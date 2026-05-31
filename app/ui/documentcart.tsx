import React from "react";
type DocumentCardProps = {
  title: string;
  date: string;
  previewImage?: string;
  previewText?: string;
};

const DocumentCard = ({ title, date, previewImage, previewText }: DocumentCardProps) => {
  return (
    <div className="border rounded-xl shadow-sm hover:shadow-md transition p-4 w-full max-w-md bg-gradient-to-r from-gray-300 to-gray-500">
      
      {/* Preview Section */}
      <div className="h-40 w-full bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center">
        {previewImage ? (
          <img
            src={previewImage}
            alt="document preview"
            className="w-full h-full object-cover"
          />
        ) : (
          <p className="text-gray-500 text-sm p-2 line-clamp-3">
            {previewText || "No preview available"}
          </p>
        )}
      </div>

      {/* Content */}
      <div className="mt-3">
        <h2 className="text-lg font-semibold text-gray-800 line-clamp-1">
          {title}
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Posted on: {new Date(date).toLocaleDateString()}
        </p>
      </div>
    </div>
  );
};

export default DocumentCard;