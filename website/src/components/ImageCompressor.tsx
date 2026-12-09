import { useState, useRef } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Download, Loader2, Upload, X, Image as ImageIcon, Settings, AlertCircle, DownloadCloud } from 'lucide-react';
import JSZip from 'jszip';

interface CompressedImage {
  id: string;
  file: File;
  preview: string;
  originalSize: number;
  compressedBlob?: Blob;
  compressedSize?: number;
  compressedPreview?: string;
}

export function ImageCompressor() {
  const [images, setImages] = useState<CompressedImage[]>([]);
  const [isCompressing, setIsCompressing] = useState(false);
  const [compressionQuality, setCompressionQuality] = useState<number>(0.7);
  const [progress, setProgress] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  const compressImage = async (file: File, quality: number): Promise<{ blob: Blob; preview: string }> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d')!;
        
        canvas.width = img.width;
        canvas.height = img.height;
        
        ctx.drawImage(img, 0, 0);
        
        canvas.toBlob(
          (blob) => {
            const preview = canvas.toDataURL('image/jpeg', quality);
            resolve({ blob: blob!, preview });
          },
          'image/jpeg',
          quality
        );
      };
      img.src = URL.createObjectURL(file);
    });
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    await addImages(files);
  };

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files).filter(file => 
      file.type.startsWith('image/')
    );
    await addImages(files);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const addImages = async (files: File[]) => {
    const imageFiles = files.filter(file => file.type.startsWith('image/'));
    
    if (imageFiles.length === 0) {
      alert('الرجاء اختيار ملفات صور فقط (JPG, PNG, إلخ)');
      return;
    }

    setIsCompressing(true);
    setProgress('جاري ضغط الصور...');

    const newImages: CompressedImage[] = await Promise.all(
      imageFiles.map(async (file) => {
        const preview = URL.createObjectURL(file);
        const { blob, preview: compressedPreview } = await compressImage(file, compressionQuality);
        
        return {
          id: Math.random().toString(36).substr(2, 9),
          file: file,
          preview: preview,
          originalSize: file.size,
          compressedBlob: blob,
          compressedSize: blob.size,
          compressedPreview: compressedPreview,
        };
      })
    );

    setImages(prev => [...prev, ...newImages]);
    setIsCompressing(false);
    setProgress('');
  };

  const handleRecompress = async () => {
    if (images.length === 0) return;
    
    setIsCompressing(true);
    setProgress('جاري إعادة ضغط الصور...');
    
    const recompressedImages = await Promise.all(
      images.map(async (img) => {
        const { blob, preview } = await compressImage(img.file, compressionQuality);
        return {
          ...img,
          compressedBlob: blob,
          compressedSize: blob.size,
          compressedPreview: preview,
        };
      })
    );
    
    setImages(recompressedImages);
    setIsCompressing(false);
    setProgress('');
  };

  const handleRemoveImage = (id: string) => {
    setImages(prev => {
      const img = prev.find(i => i.id === id);
      if (img) {
        URL.revokeObjectURL(img.preview);
      }
      return prev.filter(i => i.id !== id);
    });
  };

  const handleDownloadSingle = (img: CompressedImage) => {
    if (!img.compressedBlob) return;
    
    const url = URL.createObjectURL(img.compressedBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `compressed-${img.file.name}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadAll = async () => {
    if (images.length === 0) return;

    try {
      setProgress('جاري إنشاء ملف ZIP...');
      
      const zip = new JSZip();
      const folder = zip.folder('compressed-images');

      images.forEach((img, index) => {
        if (img.compressedBlob) {
          folder!.file(`compressed-${index + 1}-${img.file.name}`, img.compressedBlob);
        }
      });

      const zipBlob = await zip.generateAsync({ 
        type: 'blob',
        compression: 'DEFLATE',
        compressionOptions: { level: 9 }
      });
      
      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `compressed-images-${Date.now()}.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      setProgress('');
    } catch (error) {
      console.error('Error creating zip:', error);
      alert('حدث خطأ أثناء إنشاء ملف ZIP');
      setProgress('');
    }
  };

  const handleClearAll = () => {
    images.forEach(img => URL.revokeObjectURL(img.preview));
    setImages([]);
    setProgress('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const totalOriginalSize = images.reduce((sum, img) => sum + img.originalSize, 0);
  const totalCompressedSize = images.reduce((sum, img) => sum + (img.compressedSize || img.originalSize), 0);
  const compressionRatio = totalOriginalSize > 0 
    ? Math.round((1 - totalCompressedSize / totalOriginalSize) * 100) 
    : 0;

  const getCompressionLevelLabel = (level: number): string => {
    if (level >= 0.9) return 'جودة عالية جداً';
    if (level >= 0.7) return 'جودة عالية';
    if (level >= 0.5) return 'جودة متوسطة';
    if (level >= 0.3) return 'ضغط عالي';
    return 'ضغط قوي جداً';
  };

  return (
    <div className="mb-8">
      <div className="mb-6 text-right">
        <h2 className="mb-2">ضغط الصور</h2>
        <p className="text-gray-600">قلل حجم الصور مع الحفاظ على جودة مناسبة</p>
      </div>

      {images.length === 0 ? (
        <Card
          className="p-12 text-center border-2 border-dashed border-green-300 hover:border-green-500 transition-colors cursor-pointer bg-gradient-to-br from-green-50 to-emerald-50"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onClick={() => fileInputRef.current?.click()}
        >
          <div className="flex flex-col items-center gap-4">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <Upload className="size-10 text-green-600" />
            </div>
            <div className="text-right">
              <h3 className="mb-2">اسحب الصور هنا أو انقر للاختيار</h3>
              <p className="text-gray-600">
                سيتم ضغط الصور تلقائياً عند رفعها
              </p>
            </div>
            <Button className="gap-2 bg-green-600 hover:bg-green-700">
              <Upload className="size-5" />
              اختر الصور
            </Button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileSelect}
            className="hidden"
          />
        </Card>
      ) : (
        <>
          {/* Compression Settings */}
          <Card className="p-6 mb-6 bg-gradient-to-r from-green-50 to-emerald-50">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Settings className="size-5 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="mb-1">إعدادات الضغط</h3>
                  <p className="text-sm text-gray-600">
                    {getCompressionLevelLabel(compressionQuality)} - التوفير: {compressionRatio}%
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>ضغط قوي</span>
                  <span className="font-medium">{Math.round(compressionQuality * 100)}%</span>
                  <span>جودة عالية</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="1"
                  step="0.1"
                  value={compressionQuality}
                  onChange={(e) => setCompressionQuality(parseFloat(e.target.value))}
                  disabled={isCompressing}
                  className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                />
                <div className="flex gap-2 pt-2">
                  <Button
                    onClick={handleRecompress}
                    disabled={isCompressing}
                    size="sm"
                    variant="outline"
                    className="gap-2"
                  >
                    <Settings className="size-4" />
                    {isCompressing ? 'جاري الضغط...' : 'تطبيق الضغط'}
                  </Button>
                  <Button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isCompressing}
                    size="sm"
                    variant="outline"
                    className="gap-2"
                  >
                    <Upload className="size-4" />
                    إضافة المزيد
                  </Button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t">
                <div className="text-center">
                  <p className="text-sm text-gray-600">عدد الصور</p>
                  <p className="text-xl font-medium text-green-600">{images.length}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-600">الحجم الأصلي</p>
                  <p className="text-xl font-medium">{formatFileSize(totalOriginalSize)}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-600">بعد الضغط</p>
                  <p className="text-xl font-medium text-green-600">{formatFileSize(totalCompressedSize)}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-600">التوفير</p>
                  <p className="text-xl font-medium text-green-600">{compressionRatio}%</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Images Grid */}
          <Card className="p-6 mb-6">
            <div className="flex items-center justify-between mb-4 pb-4 border-b">
              <div className="flex items-center gap-2">
                <ImageIcon className="size-5 text-green-600" />
                <h3>الصور المضغوطة ({images.length})</h3>
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={handleDownloadAll}
                  disabled={isCompressing}
                  className="gap-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                >
                  <DownloadCloud className="size-5" />
                  تحميل الكل (ZIP)
                </Button>
                <Button
                  onClick={handleClearAll}
                  disabled={isCompressing}
                  variant="outline"
                  size="sm"
                  className="gap-2"
                >
                  <X className="size-4" />
                  مسح الكل
                </Button>
              </div>
            </div>

            {progress && (
              <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2">
                <Loader2 className="size-4 animate-spin text-green-600" />
                <p className="text-sm text-green-700">{progress}</p>
              </div>
            )}

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {images.map((img, index) => (
                <Card key={img.id} className="overflow-hidden group">
                  <div className="relative aspect-square bg-gray-100">
                    <img
                      src={img.compressedPreview || img.preview}
                      alt={`صورة ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                    
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-2">
                      <Button
                        size="sm"
                        onClick={() => handleDownloadSingle(img)}
                        className="gap-2 w-full"
                      >
                        <Download className="size-4" />
                        تحميل
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleRemoveImage(img.id)}
                        className="gap-2 w-full"
                      >
                        <X className="size-4" />
                        حذف
                      </Button>
                    </div>

                    {/* Compression Badge */}
                    <div className="absolute top-2 right-2 bg-green-600 text-white px-2 py-1 rounded-md text-xs font-medium shadow-lg">
                      -{Math.round((1 - (img.compressedSize || img.originalSize) / img.originalSize) * 100)}%
                    </div>
                  </div>
                  
                  <div className="p-3 bg-green-50">
                    <p className="text-xs text-gray-600 truncate mb-1">{img.file.name}</p>
                    <div className="flex justify-between items-center">
                      <p className="text-xs text-gray-500">{formatFileSize(img.originalSize)}</p>
                      <p className="text-xs text-green-600 font-medium">
                        → {formatFileSize(img.compressedSize || img.originalSize)}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </Card>
        </>
      )}

      {/* Info Box */}
      <Card className="p-4 bg-green-50 border-green-200">
                  <AlertCircle className="size-5 text-green-600 flex-shrink-0 mt-0.5" />
         <div className="flex items-center justify-end">
        <div className="flex gap-3">

          <div className="text-sm text-gray-700">
            <p className="mb-1 text-right">💡 <strong>نصائح للحصول على أفضل نتائج:</strong></p>
            <ul className="list-disc space-y-1 pr-5" dir="rtl" style={{ textAlign: 'right' }}>
              <li className="text-right">للصور العادية: استخدم جودة 70-80% للحصول على توازن جيد</li>
              <li className="text-right">لصور الويب: يمكنك النزول إلى 50-60% مع فقد بسيط في الجودة</li>
              <li className="text-right">جميع العمليات تتم محلياً - خصوصية كاملة 🔒</li>
            </ul>
          </div>
        </div>
            </div>
      </Card>
    </div>
  );
}