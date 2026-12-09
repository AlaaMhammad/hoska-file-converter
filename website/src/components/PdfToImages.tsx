import { useState, useRef } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Download, Loader2, FileText, Upload, X, Image as ImageIcon, DownloadCloud, AlertCircle } from 'lucide-react';
import JSZip from 'jszip';
import { PDFDocument } from 'pdf-lib';

interface ExtractedImage {
  pageNumber: number;
  dataUrl: string;
  blob: Blob;
}

export function PdfToImages() {
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractedImages, setExtractedImages] = useState<ExtractedImage[]>([]);
  const [progress, setProgress] = useState<string>('');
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
      setExtractedImages([]);
      setProgress('');
    } else {
      alert('الرجاء اختيار ملف PDF فقط');
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type === 'application/pdf') {
      setPdfFile(file);
      setExtractedImages([]);
      setProgress('');
    } else {
      alert('الرجاء اختيار ملف PDF فقط');
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleExtract = async () => {
    if (!pdfFile) return;
    
    setIsExtracting(true);
    setExtractedImages([]);
    setProgress('جاري تحميل ملف PDF...');

    try {
      // Method 1: Using Canvas and URL rendering
      const fileUrl = URL.createObjectURL(pdfFile);
      
      // Create an iframe to load PDF
      const iframe = document.createElement('iframe');
      iframe.style.display = 'none';
      document.body.appendChild(iframe);
      
      // Try to use PDF.js from CDN
      setProgress('جاري تحميل مكتبة PDF.js...');
      
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
      
      await new Promise((resolve, reject) => {
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });

      // @ts-ignore - PDF.js loaded from CDN
      const pdfjsLib = window.pdfjsLib;
      
      if (!pdfjsLib) {
        throw new Error('فشل تحميل مكتبة PDF.js');
      }

      pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

      setProgress('جاري قراءة ملف PDF...');
      const arrayBuffer = await pdfFile.arrayBuffer();
      const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
      const pdf = await loadingTask.promise;
      
      const numPages = pdf.numPages;
      setProgress(`جاري استخراج ${numPages} صفحة...`);
      
      const images: ExtractedImage[] = [];

      for (let pageNum = 1; pageNum <= numPages; pageNum++) {
        setProgress(`استخراج صفحة ${pageNum} من ${numPages}...`);
        
        const page = await pdf.getPage(pageNum);
        const scale = 2.0; // Higher quality
        const viewport = page.getViewport({ scale });
        
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        
        if (!context) continue;
        
        canvas.width = viewport.width;
        canvas.height = viewport.height;

        const renderContext = {
          canvasContext: context,
          viewport: viewport,
        };

        await page.render(renderContext).promise;

        // Convert to blob
        const blob = await new Promise<Blob>((resolve) => {
          canvas.toBlob((b) => {
            if (b) resolve(b);
          }, 'image/jpeg', 0.95);
        });

        const dataUrl = canvas.toDataURL('image/jpeg', 0.95);

        images.push({
          pageNumber: pageNum,
          dataUrl: dataUrl,
          blob: blob,
        });
      }

      setExtractedImages(images);
      setProgress(`✅ تم استخراج ${images.length} صورة بنجاح!`);
      
      // Cleanup
      URL.revokeObjectURL(fileUrl);
      document.body.removeChild(iframe);
      
    } catch (error) {
      console.error('Error extracting images:', error);
      setProgress('');
      alert('❌ حدث خطأ أثناء تحويل PDF إلى صور.\n\nالأسباب المحتملة:\n- الملف محمي بكلمة مرور\n- الملف تالف\n- مشكلة في الاتصال بالإنترنت\n\nيرجى المحاولة مرة أخرى أو استخدام ملف PDF آخر.');
    } finally {
      setIsExtracting(false);
    }
  };

  const handleDownloadAll = async () => {
    if (extractedImages.length === 0) return;

    try {
      const zip = new JSZip();
      const folder = zip.folder('pdf-images');

      extractedImages.forEach((img) => {
        folder!.file(`صفحة-${img.pageNumber}.jpg`, img.blob);
      });

      const zipBlob = await zip.generateAsync({ 
        type: 'blob',
        compression: 'DEFLATE',
        compressionOptions: { level: 9 }
      });
      
      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${pdfFile?.name.replace('.pdf', '')}_صور.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error creating zip:', error);
      alert('حدث خطأ أثناء إنشاء ملف ZIP');
    }
  };

  const handleDownloadSingle = (img: ExtractedImage) => {
    const url = URL.createObjectURL(img.blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `صفحة-${img.pageNumber}.jpg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleRemove = () => {
    setPdfFile(null);
    setExtractedImages([]);
    setProgress('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="mb-8">
      <div className="mb-6 text-right">
        <h2 className="mb-2">تحويل PDF إلى صور</h2>
        <p className="text-gray-600">استخرج جميع صفحات PDF كصور منفصلة بجودة عالية</p>
      </div>

      {!pdfFile ? (
        <Card
          className="p-12 text-center border-2 border-dashed border-purple-300 hover:border-purple-500 transition-colors cursor-pointer bg-gradient-to-br from-purple-50 to-pink-50"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onClick={() => fileInputRef.current?.click()}
        >
          <div className="flex flex-col items-center gap-4">
            <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center">
              <Upload className="size-10 text-purple-600" />
            </div>
            <div className="text-right">
              <h3 className="mb-2">اسحب ملف PDF هنا أو انقر للاختيار</h3>
              <p className="text-gray-600">
                سيتم استخراج كل صفحة كصورة JPG منفصلة
              </p>
            </div>
            <Button className="gap-2 bg-purple-600 hover:bg-purple-700">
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
          <Card className="p-6 mb-6 bg-gradient-to-r from-purple-50 to-pink-50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="size-8 text-white" />
                </div>
                <div>
                  <h3 className="mb-1">{pdfFile.name}</h3>
                  <p className="text-gray-600">
                    الحجم: {formatFileSize(pdfFile.size)}
                  </p>
                  {progress && (
                    <p className="text-sm text-purple-600 mt-1 flex items-center gap-2">
                      {isExtracting && <Loader2 className="size-4 animate-spin" />}
                      {progress}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                {extractedImages.length === 0 && (
                  <Button
                    onClick={handleExtract}
                    disabled={isExtracting}
                    className="gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                  >
                    {isExtracting ? (
                      <>
                        <Loader2 className="size-5 animate-spin" />
                        جاري الاستخراج...
                      </>
                    ) : (
                      <>
                        <ImageIcon className="size-5" />
                        استخراج الصور
                      </>
                    )}
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRemove}
                  disabled={isExtracting}
                  className="gap-2"
                >
                  <X className="size-4" />
                  إزالة
                </Button>
              </div>
            </div>
          </Card>

          {/* Extracted Images Preview */}
          {extractedImages.length > 0 && (
            <>
              <Card className="p-6 mb-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <ImageIcon className="size-5 text-purple-600" />
                    </div>
                    <div>
                      <h3>تم استخراج {extractedImages.length} صورة</h3>
                      <p className="text-sm text-gray-600">جودة عالية - جاهزة للتحميل</p>
                    </div>
                  </div>
                  <Button
                    onClick={handleDownloadAll}
                    className="gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                  >
                    <DownloadCloud className="size-5" />
                    تحميل الكل (ZIP)
                  </Button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {extractedImages.map((img) => (
                    <Card key={img.pageNumber} className="overflow-hidden group hover:shadow-lg transition-shadow">
                      <div className="relative aspect-[3/4] bg-gray-100">
                        <img
                          src={img.dataUrl}
                          alt={`صفحة ${img.pageNumber}`}
                          className="w-full h-full object-contain"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-4">
                          <Button
                            size="sm"
                            onClick={() => handleDownloadSingle(img)}
                            className="gap-2 w-full"
                          >
                            <Download className="size-4" />
                            تحميل
                          </Button>
                        </div>
                      </div>
                      <div className="p-3 text-center bg-purple-50">
                        <p className="text-sm">صفحة {img.pageNumber}</p>
                      </div>
                    </Card>
                  ))}
                </div>
              </Card>
            </>
          )}
        </>
      )}

      {/* Info Box */}
      <Card className="p-4 bg-purple-50 border-purple-200 mt-4">
         <AlertCircle className="size-5 text-purple-600 flex-shrink-0 mt-0.5" />
      <div className="flex items-center justify-end">
        <div className="flex gap-3">
         
          <div className="text-sm text-gray-700 text-right">
            <p className="mb-1">💡 <strong>ملاحظة:</strong> يتم تحميل مكتبة PDF.js من الإنترنت عند أول استخدام.</p>
            <p>✅ جميع العمليات تتم في متصفحك - لا يتم رفع الملفات لأي سيرفر خارجي.</p>
          </div>
        </div>
         </div>
      </Card>
    </div>
  );
}