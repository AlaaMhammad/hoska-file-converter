import { useRef } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Upload, Plus } from 'lucide-react';

interface UploadAreaProps {
  onImagesAdd: (files: FileList | null) => void;
  hasImages: boolean;
}

export function UploadArea({ onImagesAdd, hasImages }: UploadAreaProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    onImagesAdd(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onImagesAdd(e.target.files);
  };

  if (hasImages) {
    return (
      <div className="mb-6">
        <Button
          onClick={handleClick}
          variant="outline"
          className="w-full gap-2"
        >
          <Plus className="size-5" />
          إضافة المزيد من الصور
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileChange}
          className="hidden"
        />
      </div>
    );
  }

  return (
    <Card
      className="p-12 text-center border-2 border-dashed border-gray-300 hover:border-blue-500 transition-colors cursor-pointer bg-white"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onClick={handleClick}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
          <Upload className="size-10 text-blue-600" />
        </div>
        <div>
          <h3 className="mb-2">اسحب الصور هنا أو انقر للاختيار</h3>
          <p className="text-gray-600">
            يمكنك رفع صور متعددة دفعة واحدة
          </p>
        </div>
        <Button className="gap-2">
          <Upload className="size-5" />
          اختر الصور
        </Button>
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileChange}
        className="hidden"
      />
    </Card>
  );
}
