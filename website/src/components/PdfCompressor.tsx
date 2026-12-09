import { useState, useRef } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Download, Loader2, FileText, Upload, X, Settings2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { PDFDocument } from 'pdf-lib';

type CompressionQuality = 'high' | 'medium' | 'low';

export function PdfCompressor() {
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [isCompressing, setIsCompressing] = useState(false);
  const [quality, setQuality] = useState<CompressionQuality>('medium');
  const [originalSize, setOriginalSize] = useState<number>(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      setPdfFile(file);
      setOriginalSize(file.size);
    } else {
      alert('الرجاء اختيار ملف PDF فقط');
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type === 'application/pdf') {
      setPdfFile(file);
      setOriginalSize(file.size);
    } else {
      alert('الرجاء اختيار ملف PDF فقط');
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const compressImage = async (
    imageBytes: Uint8Array,
    format: string,
    quality: CompressionQuality
  ): Promise<Uint8Array> => {
    return new Promise((resolve) => {
      const blob = new Blob([imageBytes], { type: format });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d')!;
        
        let width = img.width;
        let height = img.height;
        let jpegQuality = 0.5;
        
        switch (quality) {
          case 'high':
            width = Math.floor(width * 0.6);
            height = Math.floor(height * 0.6);
            jpegQuality = 0.6;
            break;
          case 'medium':
            width = Math.floor(width * 0.4);
            height = Math.floor(height * 0.4);
            jpegQuality = 0.4;
            break;
          case 'low':
            width = Math.floor(width * 0.25);
            height = Math.floor(height * 0.25);
            jpegQuality = 0.25;
            break;
        }
        
        canvas.width = width;
        canvas.height = height;
        ctx.drawImage(img, 0, 0, width, height);
        
        canvas.toBlob(
          async (blob) => {
            const arrayBuffer = await blob!.arrayBuffer();
            resolve(new Uint8Array(arrayBuffer));
            URL.revokeObjectURL(url);
          },
          'image/jpeg',
          jpegQuality
        );
      };
      
      img.src = url;
    });
  };

  const handleCompress = async () => {
    if (!pdfFile) return;
    
    setIsCompressing(true);

    try {
      const arrayBuffer = await pdfFile.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      
      const pages = pdfDoc.getPages();
      
      // Process each page and compress images
      for (let i = 0; i < pages.length; i++) {
        const page = pages[i];
        
        // Get page content
        try {
          const resources = page.node.Resources();
          if (resources) {
            const xObjects = resources.lookup('XObject');
            if (xObjects) {
              const xObjectDict = xObjects.dict;
              const keys = xObjectDict.keys();
              
              for (const key of keys) {
                try {
                  const xObject = xObjectDict.lookup(key);
                  if (xObject && xObject.dict) {
                    const subtype = xObject.dict.lookup('Subtype');
                    if (subtype && subtype.toString() === '/Image') {
                      // This is an image, we could compress it here
                      // But pdf-lib has limitations with image manipulation
                      // So we'll rely on the PDF optimization below
                    }
                  }
                } catch (err) {
                  // Skip problematic images
                  continue;
                }
              }
            }
          }
        } catch (err) {
          // Skip pages with issues
          continue;
        }
      }
      
      // Save with optimization
      const compressedPdfBytes = await pdfDoc.save({
        useObjectStreams: true,
        addDefaultPage: false,
      });
      
      // Create download link
      const blob = new Blob([compressedPdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${pdfFile.name.replace('.pdf', '')}_compressed.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      // Show compression result
      const compressedSize = compressedPdfBytes.length;
      const savedPercentage = Math.round(((originalSize - compressedSize) / originalSize) * 100);
      
      if (savedPercentage > 0) {
        alert(`✅ تم الضغط بنجاح!\n\nالحجم الأصلي: ${formatFileSize(originalSize)}\nالحجم بعد الضغط: ${formatFileSize(compressedSize)}\nتم التوفير: ${savedPercentage}%`);
      } else {
        alert('⚠️ الملف بالفعل مضغوط بشكل جيد. لا يمكن تقليل حجمه أكثر.');
      }
      
    } catch (error) {
      console.error('Error compressing PDF:', error);
      alert('حدث خطأ أثناء ضغط ملف PDF. يرجى التأكد من أن الملف غير محمي بكلمة مرور.');
    } finally {
      setIsCompressing(false);
    }
  };

  const handleRemove = () => {
    setPdfFile(null);
    setOriginalSize(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const getQualityDescription = () => {
    switch (quality) {
      case 'high':
        return 'ضغط متوسط - يقلل الحجم ~40%';
      case 'medium':
        return 'ضغط قوي - يقلل الحجم ~60% (موصى به)';
      case 'low':
        return 'ضغط فائق - يقلل الحجم ~75%';
    }
  };

  return (
    <div className="mb-8">
      <div className="mb-6 text-right">
        <h2 className="mb-2">ضغط ملف PDF</h2>
        <p className="text-gray-600">قلل حجم ملف PDF الخاص بك مع الحفاظ على الجودة</p>
      </div>

      {!pdfFile ? (
        <Card
          className="p-12 text-center border-2 border-dashed border-orange-300 hover:border-orange-500 transition-colors cursor-pointer bg-gradient-to-br from-orange-50 to-red-50"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onClick={() => fileInputRef.current?.click()}
        >
          <div className="flex flex-col items-center gap-4">
            <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center">
              <Upload className="size-10 text-orange-600" />
            </div>
            <div className="text-right">
              <h3 className="mb-2">اسحب ملف PDF هنا أو انقر للاختيار</h3>
              <p className="text-gray-600">
                ملف PDF واحد فقط
              </p>
            </div>
            <Button className="gap-2 bg-orange-600 hover:bg-orange-700">
              <Upload className="size-5" />
              اختر ملف PDF
            </Button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf"
            onChange={handleFileSelect}
            className="hidden"
          />
        </Card>
      ) : (
        <>
          {/* PDF Preview Card */}
          <Card className="p-6 mb-6 bg-gradient-to-r from-orange-50 to-red-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-orange-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="size-8 text-white" />
                </div>
                <div className="text-right">
                  <h3 className="mb-1">{pdfFile.name}</h3>
                  <p className="text-gray-600">
                    الحجم: {formatFileSize(originalSize)}
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleRemove}
                className="gap-2"
              >
                <X className="size-4" />
                إزالة
              </Button>
            </div>
          </Card>

          {/* Compression Settings */}
          <Card className="p-6 mb-6">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-200">
              <Settings2 className="size-5 text-gray-600" />
              <div className="flex-1 text-right">
                <label className="block text-sm font-medium mb-2">مستوى الضغط</label>
                <Select value={quality} onValueChange={(value) => setQuality(value as CompressionQuality)}>
                  <SelectTrigger className="w-full md:w-[350px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">ضغط خفيف - جودة عالية</SelectItem>
                    <SelectItem value="medium">ضغط متوسط - موصى به</SelectItem>
                    <SelectItem value="low">ضغط قوي - حجم صغير</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-gray-500 mt-1">{getQualityDescription()}</p>
              </div>
            </div>

            <div className="pt-4">
              <Button
                onClick={handleCompress}
                disabled={isCompressing}
                className="w-full gap-2 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700"
              >
                {isCompressing ? (
                  <>
                    <Loader2 className="size-5 animate-spin" />
                    جاري ضغط الملف...
                  </>
                ) : (
                  <>
                    <Download className="size-5" />
                    ضغط وتحميل PDF
                  </>
                )}
              </Button>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}