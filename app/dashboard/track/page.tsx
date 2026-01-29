'use client';

import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Eye, Search } from 'lucide-react';
import { useState } from 'react';

type TrackStatus = 'pending' | 'in-progress' | 'completed';

type TrackItem = {
  id: string;
  title: string;
  submitDate: string;
  status: TrackStatus;
  department: string;
  handler: string;
  note?: string;
};

const mockTrackItems: TrackItem[] = [
  {
    id: 'HS-2024-001',
    title: 'Cấp giấy chứng thực',
    submitDate: '2024-01-15',
    status: 'completed',
    department: 'Tư pháp - Hộ tịch',
    handler: 'Nguyễn Văn Hùng',
    note: 'Hồ sơ đã được trả kết quả.',
  },
  {
    id: 'HS-2024-002',
    title: 'Đăng ký biến động dân số',
    submitDate: '2024-01-16',
    status: 'in-progress',
    department: 'Tư pháp - Hộ tịch',
    handler: 'Trần Thị Mai',
    note: 'Đang xử lý.',
  },
  {
    id: 'HS-2024-003',
    title: 'Cấp phép xây dựng',
    submitDate: '2024-01-10',
    status: 'pending',
    department: 'Địa chính - Xây dựng',
    handler: 'Phạm Văn Long',
    note: 'Chờ tiếp nhận.',
  },
];

function statusLabel(status: TrackStatus) {
  if (status === 'completed') return 'Hoàn thành';
  if (status === 'in-progress') return 'Đang xử lý';
  return 'Chưa xử lý';
}

function statusBadgeClass(status: TrackStatus) {
  if (status === 'completed') return 'bg-green-500/20 text-green-500 border-green-500/30';
  if (status === 'in-progress') return 'bg-blue-500/20 text-blue-500 border-blue-500/30';
  return 'bg-gray-500/20 text-gray-500 border-gray-500/30';
}

export default function TrackPage() {
  const [caseId, setCaseId] = useState('');
  const [searched, setSearched] = useState(false);
  const [results, setResults] = useState<TrackItem[]>([]);
  const [openDetail, setOpenDetail] = useState(false);
  const [selected, setSelected] = useState<TrackItem | null>(null);

  const handleSearch = () => {
    const q = caseId.trim().toLowerCase();
    setSearched(true);
    if (!q) {
      setResults([]);
      return;
    }
    setResults(mockTrackItems.filter((x) => x.id.toLowerCase().includes(q)));
  };

  const openModal = (item: TrackItem) => {
    setSelected(item);
    setOpenDetail(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">
          Tra cứu hồ sơ của tôi
        </h1>
        <p className="text-muted-foreground mt-1">
          Nhập mã hồ sơ để theo dõi tình trạng
        </p>
      </div>

      <Card className="bg-card border-border p-6">
        <div className="max-w-xl mx-auto space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Mã hồ sơ
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="HS-2024-001"
                  value={caseId}
                  onChange={(e) => setCaseId(e.target.value)}
                  className="pl-10 bg-white text-muted-foreground placeholder:text-muted-foreground/70"
                />
              </div>
              <Button onClick={handleSearch} className="bg-primary text-primary-foreground hover:bg-primary/90">
                Tra cứu
              </Button>
            </div>
          </div>

          {!searched && (
            <div className="pt-2 text-center text-muted-foreground text-sm">
              <p>Bấm “Tra cứu” để lọc kết quả</p>
            </div>
          )}
        </div>
      </Card>

      {searched && (
        <div className="max-w-3xl mx-auto space-y-3">
          {results.length === 0 ? (
            <Card className="bg-card border-border p-4">
              <p className="text-sm text-muted-foreground">Không tìm thấy hồ sơ phù hợp.</p>
            </Card>
          ) : (
            results.map((item) => (
              <Card key={item.id} className="bg-card border-border p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono bg-muted px-2 py-1 rounded">{item.id}</span>
                      <Badge className={statusBadgeClass(item.status)}>{statusLabel(item.status)}</Badge>
                    </div>
                    <div className="mt-2 font-semibold text-foreground truncate">{item.title}</div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      Nộp: {item.submitDate} • {item.department}
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="border-border bg-transparent"
                    onClick={() => openModal(item)}
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Xem chi tiết
                  </Button>
                </div>
              </Card>
            ))
          )}
        </div>
      )}

      <Dialog open={openDetail} onOpenChange={setOpenDetail}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Chi tiết hồ sơ</DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Mã hồ sơ</label>
                  <Input readOnly value={selected.id} className="bg-white text-muted-foreground" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Trạng thái</label>
                  <Input readOnly value={statusLabel(selected.status)} className="bg-white text-muted-foreground" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-foreground block mb-2">Thủ tục</label>
                  <Input readOnly value={selected.title} className="bg-white text-muted-foreground" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Ngày nộp</label>
                  <Input readOnly value={selected.submitDate} className="bg-white text-muted-foreground" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Đơn vị</label>
                  <Input readOnly value={selected.department} className="bg-white text-muted-foreground" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-foreground block mb-2">Cán bộ phụ trách</label>
                  <Input readOnly value={selected.handler} className="bg-white text-muted-foreground" />
                </div>
              </div>

              {selected.note && (
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Ghi chú</label>
                  <Input readOnly value={selected.note} className="bg-white text-muted-foreground" />
                </div>
              )}

              <div className="flex justify-end">
                <Button variant="outline" className="border-border bg-transparent" onClick={() => setOpenDetail(false)}>
                  Đóng
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
