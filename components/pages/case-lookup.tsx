'use client';

import { useMemo, useState } from 'react';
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

type CaseStatus = 'pending' | 'in-progress' | 'completed';

type CaseItem = {
  id: string;
  title: string;
  submitDate: string;
  status: CaseStatus;
  handler: string;
  department: string;
  note?: string;
};

const mockCases: CaseItem[] = [
  {
    id: 'HS-2024-001',
    title: 'Cấp giấy chứng thực',
    submitDate: '2024-01-15',
    status: 'completed',
    handler: 'Nguyễn Văn Hùng',
    department: 'Tư pháp - Hộ tịch',
    note: 'Hồ sơ đã được phê duyệt và trả kết quả.',
  },
  {
    id: 'HS-2024-002',
    title: 'Đăng ký biến động dân số',
    submitDate: '2024-01-16',
    status: 'in-progress',
    handler: 'Trần Thị Mai',
    department: 'Tư pháp - Hộ tịch',
    note: 'Đang xử lý, vui lòng theo dõi tiến độ.',
  },
  {
    id: 'HS-2024-003',
    title: 'Cấp phép xây dựng',
    submitDate: '2024-01-10',
    status: 'pending',
    handler: 'Phạm Văn Long',
    department: 'Địa chính - Xây dựng',
    note: 'Chờ tiếp nhận hồ sơ.',
  },
];

function statusLabel(status: CaseStatus) {
  if (status === 'completed') return 'Hoàn thành';
  if (status === 'in-progress') return 'Đang xử lý';
  return 'Chưa xử lý';
}

function statusBadgeClass(status: CaseStatus) {
  if (status === 'completed') return 'bg-green-500/20 text-green-500 border-green-500/30';
  if (status === 'in-progress') return 'bg-blue-500/20 text-blue-500 border-blue-500/30';
  return 'bg-gray-500/20 text-gray-500 border-gray-500/30';
}

export function CaseLookup() {
  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState(false);
  const [selected, setSelected] = useState<CaseItem | null>(null);
  const [openDetail, setOpenDetail] = useState(false);

  const results = useMemo(() => {
    if (!searched) return [] as CaseItem[];
    const q = query.trim().toLowerCase();
    if (!q) return [] as CaseItem[];
    return mockCases.filter((c) => c.id.toLowerCase().includes(q));
  }, [query, searched]);

  const handleSearch = () => {
    setSearched(true);
  };

  const openModal = (item: CaseItem) => {
    setSelected(item);
    setOpenDetail(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Tra cứu hồ sơ</h1>
        <p className="text-muted-foreground mt-1">Nhập mã hồ sơ để tra cứu trạng thái</p>
      </div>

      <Card className="bg-card border-border p-6">
        <div className="max-w-xl mx-auto">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="VD: HS-2024-001"
                className="pl-10 bg-white text-muted-foreground placeholder:text-muted-foreground/70"
              />
            </div>
            <Button onClick={handleSearch} className="bg-primary text-primary-foreground hover:bg-primary/90">
              Tìm kiếm
            </Button>
          </div>

          {searched && (
            <div className="mt-5 space-y-3">
              {results.length === 0 ? (
                <Card className="bg-card border-border p-4">
                  <p className="text-sm text-muted-foreground">
                    Không có kết quả. Vui lòng kiểm tra lại mã hồ sơ.
                  </p>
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
        </div>
      </Card>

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
