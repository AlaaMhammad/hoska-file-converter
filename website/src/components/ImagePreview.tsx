import { Card } from './ui/card';
import { Button } from './ui/button';
import { X, GripVertical } from 'lucide-react';
import { ImageFile } from '../App';

interface ImagePreviewProps {
  images: ImageFile[];
  onRemove: (id: string) => void;
  onReorder: (dragIndex: number, dropIndex: number) => void;
}

export function ImagePreview({ images, onRemove, onReorder }: ImagePreviewProps) {
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, index: number) => {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', index.toString());
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, dropIndex: number) => {
    e.preventDefault();
    const dragIndex = parseInt(e.dataTransfer.getData('text/html'));
    if (dragIndex !== dropIndex) {
      onReorder(dragIndex, dropIndex);
    }
  };

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h3>الصور المرفوعة ({images.length})</h3>
        <p className="text-sm text-gray-600">اسحب الصور لإعادة ترتيبها</p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((image, index) => (
          <Card
            key={image.id}
            className="relative group overflow-hidden cursor-move"
            draggable
            onDragStart={(e) => handleDragStart(e, index)}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, index)}
          >
            <div className="aspect-square relative">
              <img
                src={image.preview}
                alt={`صورة ${index + 1}`}
                className="w-full h-full object-cover"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <GripVertical className="size-8 text-white" />
              </div>

              {/* Remove Button */}
              <Button
                size="sm"
                variant="destructive"
                className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove(image.id);
                }}
              >
                <X className="size-4" />
              </Button>

              {/* Image Number */}
              <div className="absolute bottom-2 right-2 bg-blue-600 text-white px-3 py-1 rounded-full text-sm">
                {index + 1}
              </div>
            </div>

            <div className="p-2 text-sm text-gray-600 truncate">
              {image.file.name}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
