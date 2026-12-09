import { useState, useRef } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Download, Loader2, Upload, X, FileText, Image as ImageIcon, GripVertical, Settings, AlertCircle } from 'lucide-react';
import { PDFDocument } from 'pdf-lib';

interface ImageFile {
  id: string;
  file: File;
  preview: string;
  originalSize: number;
  compressedBlob?: Blob;
  compressedSize?: number;
}

export function ImagesToPdf() {
  const [images, setImages] = useState<ImageFile[]>([]);
  const [isConverting, setIsConverting] = useState(false);
  const [compressionLevel, setCompressionLevel] = useState<number>(0.7);
  const [progress, setProgress] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  const compressImage = async (file: File, quality: number): Promise<Blob> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d')!;
        
        // Maintain aspect ratio
        canvas.width = img.width;
        canvas.height = img.height;
        
        ctx.drawImage(img, 0, 0);
        
        canvas.toBlob(
          (blob) => {
            resolve(blob!);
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

    const newImages: ImageFile[] = await Promise.all(
      imageFiles.map(async (file) => {
        const preview = URL.createObjectURL(file);
        const compressedBlob = await compressImage(file, compressionLevel);
        
        return {
          id: Math.random().toString(36).substr(2, 9),
          file: file,
          preview: preview,
          originalSize: file.size,
          compressedBlob: compressedBlob,
          compressedSize: compressedBlob.size,
        };
      })
    );

    setImages(prev => [...prev, ...newImages]);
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

  const handleRecompress = async () => {
    setProgress('جاري إعادة ضغط الصور...');
    
    const recompressedImages = await Promise.all(
      images.map(async (img) => {
        const compressedBlob = await compressImage(img.file, compressionLevel);
        return {
          ...img,
          compressedBlob: compressedBlob,
          compressedSize: compressedBlob.size,
        };
      })
    );
    
    setImages(recompressedImages);
    setProgress('');
  };

  const moveImage = (id: string, direction: 'up' | 'down') => {
    setImages(prev => {
      const index = prev.findIndex(img => img.id === id);
      if (index === -1) return prev;
      
      const newIndex = direction === 'up' ? index - 1 : index + 1;
      if (newIndex < 0 || newIndex >= prev.length) return prev;
      
      const newImages = [...prev];
      [newImages[index], newImages[newIndex]] = [newImages[newIndex], newImages[index]];
      return newImages;
    });
  };

  const handleConvertToPdf = async () => {
    if (images.length === 0) return;
    
    setIsConverting(true);
    setProgress('جاري إنشاء ملف PDF...');

    try {
      const pdfDoc = await PDFDocument.create();

      for (let i = 0; i < images.length; i++) {
        const img = images[i];
        setProgress(`إضافة صورة ${i + 1} من ${images.length} إلى PDF...`);
        
        const imageBlob = img.compressedBlob || img.file;
        const imageBytes = await imageBlob.arrayBuffer();
        
        let pdfImage;
        if (img.file.type === 'image/png') {
          pdfImage = await pdfDoc.embedPng(imageBytes);
        } else {
          pdfImage = await pdfDoc.embedJpg(imageBytes);
        }

        // Calculate page dimensions to fit the image
        const imgDims = pdfImage.scale(1);
        const page = pdfDoc.addPage([imgDims.width, imgDims.height]);
        
        page.drawImage(pdfImage, {
          x: 0,
          y: 0,
          width: imgDims.width,
          height: imgDims.height,
        });
      }

      setProgress('جاري حفظ ملف PDF...');
      const pdfBytes = await pdfDoc.save();
      const pdfBlob = new Blob([pdfBytes], { type: 'application/pdf' });
      
      const url = URL.createObjectURL(pdfBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `صور-محولة-${Date.now()}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setProgress('✅ تم إنشاء ملف PDF بنجاح!');
      setTimeout(() => setProgress(''), 3000);
      
    } catch (error) {
      console.error('Error converting to PDF:', error);
      alert('حدث خطأ أثناء تحويل الصور إلى PDF');
      setProgress('');
    } finally {
      setIsConverting(false);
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
        <h2 className="mb-2">تحويل الصور إلى PDF</h2>
        <p className="text-gray-600">ارفع صور متعددة، اضبط الجودة، وحولها إلى ملف PDF واحد</p>
      </div>

      {/* Upload Area */}
      {images.length === 0 ? (
        <Card
          className="p-12 text-center border-2 border-dashed border-blue-300 hover:border-blue-500 transition-colors cursor-pointer bg-gradient-to-br from-blue-50 to-cyan-50"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onClick={() => fileInputRef.current?.click()}
        >
          <div className="flex flex-col items-center gap-4">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
              <Upload className="size-10 text-blue-600" />
            </div>
            <div className="text-right">
              <h3 className="mb-2">اسحب الصور هنا أو انقر للاختيار</h3>
              <p className="text-gray-600">
                يمكنك رفع صور متعددة (JPG, PNG, WEBP, إلخ)
              </p>
            </div>
            <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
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
          <Card className="p-6 mb-6 bg-gradient-to-r from-blue-50 to-cyan-50">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Settings className="size-5 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="mb-1">إعدادات الضغط والجودة</h3>
                  <p className="text-sm text-gray-600">
                    {getCompressionLevelLabel(compressionLevel)} - التوفير: {compressionRatio}%
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>ضغط قوي</span>
                  <span className="font-medium">{Math.round(compressionLevel * 100)}%</span>
                  <span>جودة عالية</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="1"
                  step="0.1"
                  value={compressionLevel}
                  onChange={(e) => setCompressionLevel(parseFloat(e.target.value))}
                  className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex gap-2 pt-2">
                  <Button
                    onClick={handleRecompress}
                    disabled={isConverting}
                    size="sm"
                    variant="outline"
                    className="gap-2"
                  >
                    <Settings className="size-4" />
                    تطبيق الضغط
                  </Button>
                  <Button
                    onClick={() => fileInputRef.current?.click()}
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
                  <p className="text-xl font-medium text-blue-600">{images.length}</p>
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
                <ImageIcon className="size-5 text-blue-600" />
                <h3>الصور المرفوعة ({images.length})</h3>
              </div>
              <Button
                onClick={handleClearAll}
                disabled={isConverting}
                variant="outline"
                size="sm"
                className="gap-2"
              >
                <X className="size-4" />
                مسح الكل
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {images.map((img, index) => (
                <Card key={img.id} className="overflow-hidden group relative">
                  <div className="relative aspect-square bg-gray-100">
                    <img
                      src={img.preview}
                      alt={`صورة ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Overlay Controls */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-2">
                      <div className="flex gap-1">
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => moveImage(img.id, 'up')}
                          disabled={index === 0}
                          className="h-8 w-8 p-0"
                        >
                          ↑
                        </Button>
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => moveImage(img.id, 'down')}
                          disabled={index === images.length - 1}
                          className="h-8 w-8 p-0"
                        >
                          ↓
                        </Button>
                      </div>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleRemoveImage(img.id)}
                        className="gap-1"
                      >
                        <X className="size-3" />
                        حذف
                      </Button>
                    </div>

                    {/* Order Badge */}
                    <div className="absolute top-2 left-2 bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-medium shadow-lg">
                      {index + 1}
                    </div>
                  </div>
                  
                  <div className="p-3 bg-blue-50">
                    <p className="text-xs text-gray-600 truncate">{img.file.name}</p>
                    <div className="flex justify-between items-center mt-1">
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

          {/* Convert Button */}
          <Card className="p-6 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="size-6" />
                </div>
                <div>
                  <h3 className="mb-1">جاهز للتحويل</h3>
                  <p className="text-sm text-blue-100">
                    {progress || `${images.length} صورة → ملف PDF واحد`}
                  </p>
                </div>
              </div>
              <Button
                onClick={handleConvertToPdf}
                disabled={isConverting || images.length === 0}
                size="lg"
                className="gap-2 bg-white text-blue-600 hover:bg-blue-50"
              >
                {isConverting ? (
                  <>
                    <Loader2 className="size-5 animate-spin" />
                    جاري التحويل...
                  </>
                ) : (
                  <>
                    <Download className="size-5" />
                    تحويل إلى PDF
                  </>
                )}
              </Button>
            </div>
          </Card>
        </>
      )}

      {/* Info Box */}
      <Card className="p-4 bg-blue-50 border-blue-200 mt-4">
         <AlertCircle className="size-5 text-blue-600 flex-shrink-0 mt-0.5" />
         <div className="flex items-center justify-end">
        <div className="flex gap-3">
         
          <div className="text-sm text-gray-700 mr-auto">
            <p className="mb-1 text-right">💡 <strong>نصائح:</strong></p>
            <ul className="list-disc space-y-1 pr-5" dir="rtl" style={{ textAlign: 'right' }}>
              <li className="text-right">يمكنك ترتيب الصور باستخدام الأسهم</li>
              <li className="text-right">اضبط مستوى الضغط للحصول على توازن بين الجودة والحجم</li>
              <li className="text-right">جميع العمليات تتم محلياً في متصفحك - خصوصية كاملة</li>
            </ul>
          </div>
        </div>
            </div>
      </Card>
    </div>
  );
}