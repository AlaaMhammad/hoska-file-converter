import { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Download, Loader2, FileText, Trash2, Settings2 } from 'lucide-react';
import { ImageFile } from '../App';
import jsPDF from 'jspdf';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

interface ConvertButtonProps {
  images: ImageFile[];
  onClearAll: () => void;
}

type QualityOption = 'high' | 'medium' | 'low';

export function ConvertButton({ images, onClearAll }: ConvertButtonProps) {
  const [isConverting, setIsConverting] = useState(false);
  const [quality, setQuality] = useState<QualityOption>('high');

  const compressImage = (imgElement: HTMLImageElement, quality: QualityOption): string => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;
    
    let width = imgElement.width;
    let height = imgElement.height;
    
    // Reduce dimensions based on quality
    if (quality === 'medium') {
      width = Math.floor(width * 0.7);
      height = Math.floor(height * 0.7);
    } else if (quality === 'low') {
      width = Math.floor(width * 0.5);
      height = Math.floor(height * 0.5);
    }
    
    canvas.width = width;
    canvas.height = height;
    
    ctx.drawImage(imgElement, 0, 0, width, height);
    
    // JPEG quality setting
    const jpegQuality = quality === 'high' ? 0.92 : quality === 'medium' ? 0.7 : 0.5;
    
    return canvas.toDataURL('image/jpeg', jpegQuality);
  };

  const handleConvert = async () => {
    setIsConverting(true);

    try {
      let pdf: jsPDF | null = null;

      for (let i = 0; i < images.length; i++) {
        const img = images[i];
        
        // Create an image element to load the image
        await new Promise<void>((resolve, reject) => {
          const imgElement = new Image();
          imgElement.onload = () => {
            const imgWidth = imgElement.width;
            const imgHeight = imgElement.height;
            
            // Compress image
            const compressedImage = compressImage(imgElement, quality);
            
            // Convert pixels to mm (assuming 96 DPI)
            const widthMM = (imgWidth * 25.4) / 96;
            const heightMM = (imgHeight * 25.4) / 96;
            
            // Create PDF with first image or add new page
            if (i === 0) {
              pdf = new jsPDF({
                orientation: widthMM > heightMM ? 'landscape' : 'portrait',
                unit: 'mm',
                format: [widthMM, heightMM],
              });
            } else {
              pdf!.addPage([widthMM, heightMM], widthMM > heightMM ? 'landscape' : 'portrait');
            }
            
            // Add compressed image to fill the entire page
            pdf!.addImage(
              compressedImage,
              'JPEG',
              0,
              0,
              widthMM,
              heightMM
            );
            
            resolve();
          };
          imgElement.onerror = reject;
          imgElement.src = img.preview;
        });
      }

      pdf!.save('images-to-pdf.pdf');
    } catch (error) {
      console.error('Error converting to PDF:', error);
      alert('حدث خطأ أثناء التحويل. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsConverting(false);
    }
  };

  const getQualityDescription = () => {
    switch (quality) {
      case 'high':
        return 'جودة عالية - حجم كبير';
      case 'medium':
        return 'جودة متوسطة - حجم متوسط (موصى به)';
      case 'low':
        return 'جودة منخفضة - حجم صغير';
    }
  };

  return (
    <Card className="p-6 bg-gradient-to-r from-blue-50 to-purple-50">
      <div className="flex flex-col gap-4">
        {/* Quality Selector */}
        <div className="flex items-center gap-4 pb-4 border-b border-gray-200">
          <Settings2 className="size-5 text-gray-600" />
          <div className="flex-1">
            <label className="block text-sm font-medium mb-2">جودة الملف</label>
            <Select value={quality} onValueChange={(value) => setQuality(value as QualityOption)}>
              <SelectTrigger className="w-full md:w-[300px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="high">جودة عالية (100%)</SelectItem>
                <SelectItem value="medium">جودة متوسطة (70%) - موصى به</SelectItem>
                <SelectItem value="low">جودة منخفضة (50%)</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-gray-500 mt-1">{getQualityDescription()}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <FileText className="size-6 text-white" />
            </div>
            <div>
              <h3 className="mb-1">جاهز للتحويل</h3>
              <p className="text-gray-600">
                {images.length} {images.length === 1 ? 'صورة' : images.length === 2 ? 'صورتان' : 'صور'} سيتم دمجها في ملف PDF واحد
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={onClearAll}
              className="gap-2"
              disabled={isConverting}
            >
              <Trash2 className="size-5" />
              مسح الكل
            </Button>
            <Button
              onClick={handleConvert}
              disabled={isConverting}
              className="gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              {isConverting ? (
                <>
                  <Loader2 className="size-5 animate-spin" />
                  جاري التحويل...
                </>
              ) : (
                <>
                  <Download className="size-5" />
                  تحويل وتحميل PDF
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}