import { FileImage } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-end">
          <div className="flex items-center gap-3">
           
            <div className="text-right">
              <h1 className="text-xl text-right">محول ومُضغط الملفات -   والصور المجانية</h1>
              <p className="text-sm text-gray-600 text-right">
                بواسطة <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 underline">هوسكا ديف</a>
              </p>
            </div>
             <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <FileImage className="size-7 text-white" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}