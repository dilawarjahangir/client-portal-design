import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Plus, Search, Filter, Upload, FileText, Image as ImageIcon, Video, File } from "lucide-react";
import { StatusBadge } from "../components/dashboard/StatusBadge";

export function ContentLibrary() {
  const assets = [
    {
      id: 1,
      name: "Spring_Sale_Hero_Image.jpg",
      type: "image",
      size: "2.4 MB",
      tags: ["campaign", "spring", "sale"],
      language: "EN",
      status: "published" as const,
      uploadedBy: "Sarah Chen",
      uploadedAt: "Feb 20, 2026",
      versions: 2,
    },
    {
      id: 2,
      name: "Product_Launch_Video.mp4",
      type: "video",
      size: "45.2 MB",
      tags: ["product", "launch", "demo"],
      language: "EN",
      status: "published" as const,
      uploadedBy: "Mike Johnson",
      uploadedAt: "Feb 18, 2026",
      versions: 1,
    },
    {
      id: 3,
      name: "Brand_Guidelines_2026.pdf",
      type: "document",
      size: "1.8 MB",
      tags: ["brand", "guidelines"],
      language: "EN",
      status: "draft" as const,
      uploadedBy: "Emily Davis",
      uploadedAt: "Feb 15, 2026",
      versions: 3,
    },
    {
      id: 4,
      name: "Customer_Testimonial_Quote.txt",
      type: "text",
      size: "12 KB",
      tags: ["testimonial", "quote"],
      language: "EN",
      status: "published" as const,
      uploadedBy: "Alex Kim",
      uploadedAt: "Feb 12, 2026",
      versions: 1,
    },
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "image":
        return <ImageIcon className="w-5 h-5 text-blue-600" />;
      case "video":
        return <Video className="w-5 h-5 text-purple-600" />;
      case "document":
        return <FileText className="w-5 h-5 text-green-600" />;
      default:
        return <File className="w-5 h-5 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Content Library</h1>
          <p className="text-sm text-gray-600 mt-1">
            {assets.length} assets · 49.4 MB used
          </p>
        </div>
        <Button>
          <Upload className="w-4 h-4 mr-2" />
          Upload Asset
        </Button>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input placeholder="Search assets..." className="pl-10" />
          </div>
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Type
          </Button>
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Tags
          </Button>
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Status
          </Button>
        </div>
      </Card>

      {/* Assets Table */}
      <Card className="p-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Name</th>
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Type</th>
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Size</th>
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Tags</th>
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Status</th>
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Uploaded By</th>
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Versions</th>
                <th className="text-left text-xs font-semibold text-gray-600 py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {assets.map((asset) => (
                <tr key={asset.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center">
                        {getTypeIcon(asset.type)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{asset.name}</p>
                        <p className="text-xs text-gray-500">{asset.uploadedAt}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-gray-700 capitalize">{asset.type}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-gray-700">{asset.size}</span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex flex-wrap gap-1">
                      {asset.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="inline-block px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <StatusBadge status={asset.status}>
                      {asset.status === "published" ? "Published" : "Draft"}
                    </StatusBadge>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-gray-700">{asset.uploadedBy}</span>
                  </td>
                  <td className="py-3 px-4">
                    <Button variant="ghost" size="sm">
                      v{asset.versions}
                    </Button>
                  </td>
                  <td className="py-3 px-4">
                    <Button variant="outline" size="sm">
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
