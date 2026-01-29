'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useRouter } from 'next/navigation';
import {
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Search,
  Send,
  Plus,
  MessageSquare,
} from 'lucide-react';

const mockStats = {
  total: 3,
  inProgress: 1,
  completed: 1,
  pending: 1,
};

const recentCases = [
  {
    id: 'HS-2024-002',
    title: 'Đăng ký biến động dân số',
    submitDate: '2024-01-16',
    status: 'in-progress' as const,
  },
  {
    id: 'HS-2024-001',
    title: 'Cấp giấy chứng thực',
    submitDate: '2024-01-15',
    status: 'completed' as const,
  },
];

function statusBadge(status: 'pending' | 'in-progress' | 'completed') {
  if (status === 'completed') return { label: 'Hoàn thành', className: 'bg-green-500/15 text-green-700 border-green-200' };
  if (status === 'in-progress') return { label: 'Đang xử lý', className: 'bg-blue-500/15 text-blue-700 border-blue-200' };
  return { label: 'Chưa xử lý', className: 'bg-rose-500/15 text-rose-700 border-rose-200' };
}

export function CitizenHomeDashboard() {
  const router = useRouter();

  const heroBtn = 'bg-white text-blue-700 border border-blue-200 hover:bg-blue-50';
  const goBtn = 'bg-blue-600 text-white hover:bg-blue-700';

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-gradient-to-r from-blue-700 to-cyan-500 px-6 py-6 text-white shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-3xl font-bold">Bảng điều khiển</h1>
            <p className="text-white/85 mt-1">Tổng quan nhanh hồ sơ, tra cứu và phản ánh.</p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Button className={heroBtn} onClick={() => router.push('/dashboard/submit')}>
              <Plus className="w-4 h-4 mr-2" />
              Nộp hồ sơ
            </Button>
            <Button className={heroBtn} onClick={() => router.push('/dashboard/track')}>
              <Search className="w-4 h-4 mr-2" />
              Tra cứu
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-white border border-blue-100 p-6 shadow-sm hover:shadow-md transition">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground font-medium">Hồ sơ gần đây</p>
              <p className="text-3xl font-bold text-foreground mt-2">{mockStats.total}</p>
            </div>
            <div className="p-3 bg-blue-500/10 rounded-full">
              <FileText className="w-9 h-9 text-blue-600" strokeWidth={2.75} />
            </div>
          </div>
        </Card>

        <Card className="bg-white border border-yellow-100 p-6 shadow-sm hover:shadow-md transition">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground font-medium">Đang xử lý</p>
              <p className="text-3xl font-bold text-foreground mt-2">{mockStats.inProgress}</p>
            </div>
            <div className="p-3 bg-yellow-500/10 rounded-full">
              <Clock className="w-9 h-9 text-yellow-600" strokeWidth={2.75} />
            </div>
          </div>
        </Card>

        <Card className="bg-white border border-green-100 p-6 shadow-sm hover:shadow-md transition">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground font-medium">Hoàn thành</p>
              <p className="text-3xl font-bold text-foreground mt-2">{mockStats.completed}</p>
            </div>
            <div className="p-3 bg-green-500/10 rounded-full">
              <CheckCircle2 className="w-9 h-9 text-green-600" strokeWidth={2.75} />
            </div>
          </div>
        </Card>

        <Card className="bg-white border border-rose-100 p-6 shadow-sm hover:shadow-md transition">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground font-medium">Chưa xử lý</p>
              <p className="text-3xl font-bold text-foreground mt-2">{mockStats.pending}</p>
            </div>
            <div className="p-3 bg-rose-500/10 rounded-full">
              <AlertCircle className="w-9 h-9 text-rose-600" strokeWidth={2.75} />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-white border border-border p-6 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <Send className="w-5 h-5 text-blue-600" strokeWidth={2.5} />
            </div>
            <div className="flex-1 space-y-2">
              <div className="font-semibold text-foreground">Nộp hồ sơ mới</div>
              <div className="text-sm text-muted-foreground">Tạo hồ sơ và đính kèm tài liệu.</div>
              <Button className={goBtn} onClick={() => router.push('/dashboard/submit')}>
                Đi đến nộp hồ sơ <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </Card>

        <Card className="bg-white border border-border p-6 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="h-10 w-10 rounded-lg bg-cyan-500/10 flex items-center justify-center">
              <Search className="w-5 h-5 text-cyan-600" strokeWidth={2.5} />
            </div>
            <div className="flex-1 space-y-2">
              <div className="font-semibold text-foreground">Tra cứu tiến độ</div>
              <div className="text-sm text-muted-foreground">Nhập mã hồ sơ để theo dõi xử lý.</div>
              <Button className={goBtn} onClick={() => router.push('/dashboard/track')}>
                Đi đến tra cứu <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </Card>

        <Card className="bg-white border border-border p-6 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="h-10 w-10 rounded-lg bg-violet-500/10 flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-violet-600" strokeWidth={2.5} />
            </div>
            <div className="flex-1 space-y-2">
              <div className="font-semibold text-foreground">Gửi phản ánh</div>
              <div className="text-sm text-muted-foreground">Phản ánh dịch vụ để cải thiện chất lượng.</div>
              <Button className={goBtn} onClick={() => router.push('/dashboard/feedback')}>
                Đi đến phản ánh <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </Card>
      </div>

      <Card className="bg-white border border-border p-6 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-foreground">Hồ sơ gần đây</h2>
          <Button variant="outline" className="bg-white border-border" onClick={() => router.push('/dashboard/track')}>
            Xem tất cả
          </Button>
        </div>

        <div className="mt-4 space-y-3">
          {recentCases.map((c) => {
            const badge = statusBadge(c.status);
            return (
              <div key={c.id} className="rounded-lg border border-border p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono bg-slate-100 px-2 py-1 rounded">{c.id}</span>
                      <Badge className={badge.className}>{badge.label}</Badge>
                    </div>
                    <div className="mt-2 font-semibold text-foreground">{c.title}</div>
                    <div className="mt-1 text-sm text-muted-foreground">Nộp: {c.submitDate}</div>
                  </div>

                  <Button variant="outline" className="bg-white border-border" onClick={() => router.push('/dashboard/track')}>
                    Tra cứu <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
