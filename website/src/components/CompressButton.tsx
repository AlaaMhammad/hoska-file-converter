import { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Download, Loader2, FileArchive, Settings2 } from 'lucide-react';
import { ImageFile } from '../App';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import JSZip from 'jszip';

interface CompressButtonProps {
  images: ImageFile[];
}

type CompressionLevel = 'light' | 'medium' | 'heavy';

export function CompressButton({ images }: CompressButtonProps) {
  const [isCompressing, setIsCompressing] = useState(false);
  const [compressionLevel, setCompressionLevel] = useState<CompressionLevel>('medium');

  const compressImage = (imgElement: HTMLImageElement, level: CompressionLevel): Promise<Blob> => {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d')!;
      
      let width = imgElement.width;
      let height = imgElement.height;
      let quality = 0.8;
      
      // Adjust based on compression level - MUCH STRONGER
      switch (level) {
        case 'light':
          width = Math.floor(width * 0.7);
          height = Math.floor(height * 0.7);
          quality = 0.75;
          break;
        case 'medium':
          width = Math.floor(width * 0.5);
          height = Math.floor(height * 0.5);
          quality = 0.6;
          break;
        case 'heavy':
          width = Math.floor(width * 0.3);
          height = Math.floor(height * 0.3);
          quality = 0.4;
          break;
      }
      
      canvas.width = width;
      canvas.height = height;
      
      ctx.drawImage(imgElement, 0, 0, width, height);
      
      canvas.toBlob((blob) => {
        resolve(blob!);
      }, 'image/jpeg', quality);
    });
  };

  const handleCompress = async () => {
    setIsCompressing(true);

    try {
      const zip = new JSZip();
      const folder = zip.folder('compressed-images');

      for (let i = 0; i < images.length; i++) {
        const img = images[i];
        
        await new Promise<void>((resolve, reject) => {
          const imgElement = new Image();
          imgElement.onload = async () => {
            try {
              const compressedBlob = await compressImage(imgElement, compressionLevel);
              
              // Generate filename
              const originalName = img.file.name;
              const nameWithoutExt = originalName.substring(0, originalName.lastIndexOf('.')) || originalName;
              const newFileName = `${nameWithoutExt}_compressed.jpg`;
              
              folder!.file(newFileName, compressedBlob);
              resolve();
            } catch (error) {
              reject(error);
            }
          };
          imgElement.onerror = reject;
          imgElement.src = img.preview;
        });
      }

      // Generate ZIP file
      const zipBlob = await zip.generateAsync({ type: 'blob' });
      
      // Download ZIP
      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'compressed-images.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

    } catch (error) {
      console.error('Error compressing images:', error);
      alert('حدث خطأ أثناء ضغط الصور. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsCompressing(false);
    }
  };

  const getCompressionDescription = () => {
    switch (compressionLevel) {
      case 'light':
        return 'ضغط خفيف - يقلل الحجم بنسبة ~50%';
      case 'medium':
        return 'ضغط متوسط - يقلل الحجم بنسبة ~75% (موصى به)';
      case 'heavy':
        return 'ضغط قوي - يقلل الحجم بنسبة ~85%';
    }
  };

  return (
    <Card className="p-6 bg-gradient-to-r from-green-50 to-teal-50 mb-6">
      <div className="flex flex-col gap-4">
        {/* Compression Level Selector */}
        <div className="flex items-center gap-4 pb-4 border-b border-gray-200">
          <Settings2 className="size-5 text-gray-600" />
          <div className="flex-1">
            <label className="block text-sm font-medium mb-2">مستوى الضغط</label>
            <Select value={compressionLevel} onValueChange={(value) => setCompressionLevel(value as CompressionLevel)}>
              <SelectTrigger className="w-full md:w-[300px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light">ضغط خفيف (~30%)</SelectItem>
                <SelectItem value="medium">ضغط متوسط (~60%) - موصى به</SelectItem>
                <SelectItem value="heavy">ضغط قوي (~80%)</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-gray-500 mt-1">{getCompressionDescription()}</p>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <FileArchive className="size-6 text-white" />
            </div>
            <div>
              <h3 className="mb-1">ضغط الصور</h3>
              <p className="text-gray-600">
                تقليل حجم الصور مع الحفاظ على الجودة
              </p>
            </div>
          </div>

          <Button
            onClick={handleCompress}
            disabled={isCompressing}
            className="gap-2 bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700"
          >
            {isCompressing ? (
              <>
                <Loader2 className="size-5 animate-spin" />
                جاري الضغط...
              </>
            ) : (
              <>
                <Download className="size-5" />
                ضغط وتحميل الصور (ZIP)
              </>
            )}
          </Button>
        </div>
      </div>
    </Card>
  );
}