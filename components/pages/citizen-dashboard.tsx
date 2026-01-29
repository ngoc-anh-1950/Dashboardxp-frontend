'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  FileText,
  MessageSquare,
  Star,
  Plus,
  Eye,
  Download,
  Search,
  AlertCircle,
} from 'lucide-react';

// Mock data
const mySubmissions = [
  {
    id: 'HS-2024-001',
    title: 'Cấp giấy chứng thực',
    submitDate: '2024-01-15',
    status: 'completed',
    completedDate: '2024-01-22',
    rating: 5,
  },
  {
    id: 'HS-2024-002',
    title: 'Đăng ký biến động dân số',
    submitDate: '2024-01-16',
    status: 'in-progress',
    progress: 70,
    expectedDate: '2024-01-28',
  },
  {
    id: 'HS-2024-003',
    title: 'Cấp phép xây dựng',
    submitDate: '2024-01-10',
    status: 'pending',
    progress: 20,
    expectedDate: '2024-01-30',
  },
];

const feedbackOptions = [
  { rating: 5, label: 'Rất hài lòng', emoji: '😍' },
  { rating: 4, label: 'Hài lòng', emoji: '😊' },
  { rating: 3, label: 'Bình thường', emoji: '😐' },
  { rating: 2, label: 'Không hài lòng', emoji: '😞' },
  { rating: 1, label: 'Rất không hài lòng', emoji: '😠' },
];

export function CitizenDashboard() {
  const [activeTab, setActiveTab] = useState<'submissions' | 'search' | 'feedback'>('submissions');

  const [submitOpen, setSubmitOpen] = useState(false);
  const [submitForm, setSubmitForm] = useState({
    procedureName: '',
    procedureCode: '',
    citizenName: '',
    citizenId: '',
    phone: '',
    email: '',
    address: '',
    ward: '',
    district: '',
    province: '',
    note: '',
  });

  const [submissionDetailOpen, setSubmissionDetailOpen] = useState(false);
  const [submissionSelected, setSubmissionSelected] = useState<(typeof mySubmissions)[0] | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [searchPerformed, setSearchPerformed] = useState(false);
  const [searchResults, setSearchResults] = useState<typeof mySubmissions>([]);
  const [searchDetailOpen, setSearchDetailOpen] = useState(false);
  const [searchSelected, setSearchSelected] = useState<(typeof mySubmissions)[0] | null>(null);

  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedbackCaseId, setFeedbackCaseId] = useState<string | null>(null);
  const [feedbackRating, setFeedbackRating] = useState<number | null>(null);
  const [feedbackComment, setFeedbackComment] = useState('');

  const handleSearch = () => {
    const q = searchQuery.trim().toLowerCase();
    setSearchPerformed(true);
    if (!q) {
      setSearchResults([]);
      return;
    }
    setSearchResults(mySubmissions.filter((s) => s.id.toLowerCase().includes(q)));
  };

  const openSearchDetail = (item: (typeof mySubmissions)[0]) => {
    setSearchSelected(item);
    setSearchDetailOpen(true);
  };

  const openSubmissionDetail = (item: (typeof mySubmissions)[0]) => {
    setSubmissionSelected(item);
    setSubmissionDetailOpen(true);
  };

  const openFeedbackModal = (caseId: string) => {
    setFeedbackCaseId(caseId);
    setFeedbackRating(null);
    setFeedbackComment('');
    setFeedbackOpen(true);
  };

  const closeFeedbackModal = () => {
    setFeedbackOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Page Header - banner tổng quan dùng xanh nhạt */}
      <div className="rounded-lg bg-[var(--banner)] px-4 py-3">
        <h1 className="text-3xl font-bold text-foreground">
          Cổng Dịch vụ Công dân
        </h1>
        <p className="text-muted-foreground mt-1">
          Nộp hồ sơ trực tuyến, theo dõi tiến độ, gửi phản ánh
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-500/20 to-blue-500/10 border-blue-500/35 p-6 shadow-sm hover:shadow-xl transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground font-medium">Hồ sơ của tôi</p>
              <p className="text-4xl font-bold text-foreground mt-2">
                {mySubmissions.length}
              </p>
            </div>
            <div className="p-3 bg-primary/20 rounded-full">
              <FileText className="w-8 h-8 text-primary" strokeWidth={2.75} />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-500/20 to-yellow-500/10 border-yellow-500/35 p-6 shadow-sm hover:shadow-xl transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground font-medium">Đang xử lý</p>
              <p className="text-4xl font-bold text-foreground mt-2">
                {mySubmissions.filter((s) => s.status === 'in-progress').length}
              </p>
            </div>
            <div className="p-3 bg-yellow-500/25 rounded-full">
              <Clock className="w-8 h-8 text-yellow-600" strokeWidth={2.75} />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-green-500/20 to-green-500/10 border-green-500/35 p-6 shadow-sm hover:shadow-xl transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground font-medium">Hoàn thành</p>
              <p className="text-4xl font-bold text-foreground mt-2">
                {mySubmissions.filter((s) => s.status === 'completed').length}
              </p>
            </div>
            <div className="p-3 bg-green-500/25 rounded-full">
              <CheckCircle2 className="w-8 h-8 text-green-600" strokeWidth={2.75} />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-rose-500/20 to-rose-500/10 border-rose-500/35 p-6 shadow-sm hover:shadow-xl transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground font-medium">Chưa xử lý</p>
              <p className="text-4xl font-bold text-foreground mt-2">
                {mySubmissions.filter((s) => s.status === 'pending').length}
              </p>
            </div>
            <div className="p-3 bg-rose-500/25 rounded-full">
              <AlertCircle className="w-8 h-8 text-rose-600" strokeWidth={2.75} />
            </div>
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex gap-3 border-b border-border">
        {[
          { id: 'submissions', label: 'Hồ sơ của tôi', icon: FileText },
          { id: 'search', label: 'Tra cứu hồ sơ', icon: Search },
          { id: 'feedback', label: 'Gửi phản ánh', icon: MessageSquare },
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-3 px-4 font-medium text-sm transition-colors flex items-center gap-2 ${
                isActive
                  ? 'border-b-2 border-primary text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content */}
      {activeTab === 'submissions' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => setSubmitOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Nộp hồ sơ mới
            </Button>
          </div>

          {mySubmissions.map((submission) => (
            <Card
              key={submission.id}
              className="bg-card border-border p-6 hover:border-primary/50 transition"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-mono bg-muted px-2 py-1 rounded">
                      {submission.id}
                    </span>
                    <Badge
                      className={
                        submission.status === 'completed'
                          ? 'bg-green-500/20 text-green-400 border-green-500/30'
                          : submission.status === 'in-progress'
                            ? 'bg-blue-500/20 text-blue-400 border-blue-500/30'
                            : 'bg-gray-500/20 text-gray-400 border-gray-500/30'
                      }
                    >
                      {submission.status === 'completed'
                        ? 'Hoàn thành'
                        : submission.status === 'in-progress'
                          ? 'Đang xử lý'
                          : 'Chờ xử lý'}
                    </Badge>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {submission.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Nộp: {submission.submitDate}
                    {submission.status === 'completed' && (
                      <span className="ml-4">
                        • Hoàn thành: {(submission as any).completedDate}
                      </span>
                    )}
                    {submission.status !== 'completed' && (
                      <span className="ml-4">
                        • Dự kiến: {(submission as any).expectedDate}
                      </span>
                    )}
                  </p>

                  {submission.status !== 'completed' && (
                    <div className="mt-3 bg-muted/20 rounded-full h-2 overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all"
                        style={{ width: `${(submission as any).progress}%` }}
                      />
                    </div>
                  )}

                  {submission.status === 'completed' && (
                    <div className="mt-3 flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < (submission as any).rating
                              ? 'fill-yellow-500 text-yellow-500'
                              : 'text-muted-foreground'
                          }`}
                        />
                      ))}
                      <span className="text-xs text-muted-foreground ml-2">
                        {(submission as any).rating} sao
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-border bg-transparent"
                    onClick={() => openSubmissionDetail(submission)}
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    Chi tiết
                  </Button>
                  <Button variant="outline" size="sm" className="border-border bg-transparent">
                    <Download className="w-4 h-4 mr-1" />
                    Tài liệu
                  </Button>
                </div>
              </div>
            </Card>
          ))}

          <Dialog open={submitOpen} onOpenChange={setSubmitOpen}>
            <DialogContent className="sm:max-w-lg max-h-[85vh] overflow-y-auto p-4">
              <DialogHeader>
                <DialogTitle>Nộp hồ sơ mới</DialogTitle>
              </DialogHeader>

              <div className="space-y-3">
                <div className="space-y-2">
                  <div className="text-sm font-semibold text-foreground">Thông tin thủ tục</div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">Tên thủ tục</label>
                      <Input
                        value={submitForm.procedureName}
                        onChange={(e) => setSubmitForm((p) => ({ ...p, procedureName: e.target.value }))}
                        placeholder="VD: Cấp giấy chứng thực"
                        className="bg-white text-muted-foreground placeholder:text-muted-foreground/70"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">Mã thủ tục</label>
                      <Input
                        value={submitForm.procedureCode}
                        onChange={(e) => setSubmitForm((p) => ({ ...p, procedureCode: e.target.value }))}
                        placeholder="VD: TTHC-001"
                        className="bg-white text-muted-foreground placeholder:text-muted-foreground/70"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-sm font-semibold text-foreground">Thông tin công dân</div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">Họ và tên</label>
                      <Input
                        value={submitForm.citizenName}
                        onChange={(e) => setSubmitForm((p) => ({ ...p, citizenName: e.target.value }))}
                        placeholder="Nguyễn Văn A"
                        className="bg-white text-muted-foreground placeholder:text-muted-foreground/70"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">CCCD/CMND</label>
                      <Input
                        value={submitForm.citizenId}
                        onChange={(e) => setSubmitForm((p) => ({ ...p, citizenId: e.target.value }))}
                        placeholder="012345678901"
                        className="bg-white text-muted-foreground placeholder:text-muted-foreground/70"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">Số điện thoại</label>
                      <Input
                        value={submitForm.phone}
                        onChange={(e) => setSubmitForm((p) => ({ ...p, phone: e.target.value }))}
                        placeholder="090x xxx xxx"
                        className="bg-white text-muted-foreground placeholder:text-muted-foreground/70"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">Email</label>
                      <Input
                        value={submitForm.email}
                        onChange={(e) => setSubmitForm((p) => ({ ...p, email: e.target.value }))}
                        placeholder="email@example.com"
                        className="bg-white text-muted-foreground placeholder:text-muted-foreground/70"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-sm font-semibold text-foreground">File hồ sơ đính kèm</div>
                  <div>
                    <label className="text-sm font-medium text-foreground block mb-2">Tệp đính kèm</label>
                    <input
                      type="file"
                      multiple
                      className="w-full rounded-md border border-border bg-white px-3 py-2 text-sm text-muted-foreground file:mr-3 file:rounded-md file:border-0 file:bg-primary/10 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-primary"
                    />
                    <p className="text-xs text-muted-foreground mt-2">Hỗ trợ PDF/JPG/PNG. Dữ liệu hiện là mock.</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-sm font-semibold text-foreground">Địa bàn – địa chỉ</div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">Tỉnh/Thành phố</label>
                      <Input
                        value={submitForm.province}
                        onChange={(e) => setSubmitForm((p) => ({ ...p, province: e.target.value }))}
                        placeholder="VD: TP. Hà Nội"
                        className="bg-white text-muted-foreground placeholder:text-muted-foreground/70"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">Quận/Huyện</label>
                      <Input
                        value={submitForm.district}
                        onChange={(e) => setSubmitForm((p) => ({ ...p, district: e.target.value }))}
                        placeholder="VD: Quận Hoàn Kiếm"
                        className="bg-white text-muted-foreground placeholder:text-muted-foreground/70"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">Phường/Xã</label>
                      <Input
                        value={submitForm.ward}
                        onChange={(e) => setSubmitForm((p) => ({ ...p, ward: e.target.value }))}
                        placeholder="VD: Phường Tràng Tiền"
                        className="bg-white text-muted-foreground placeholder:text-muted-foreground/70"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">Địa chỉ chi tiết</label>
                      <Input
                        value={submitForm.address}
                        onChange={(e) => setSubmitForm((p) => ({ ...p, address: e.target.value }))}
                        placeholder="Số nhà, đường..."
                        className="bg-white text-muted-foreground placeholder:text-muted-foreground/70"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-sm font-semibold text-foreground">Xác nhận & nộp</div>
                  <div>
                    <label className="text-sm font-medium text-foreground block mb-2">Ghi chú (tuỳ chọn)</label>
                    <textarea
                      value={submitForm.note}
                      onChange={(e) => setSubmitForm((p) => ({ ...p, note: e.target.value }))}
                      placeholder="Nội dung bổ sung..."
                      rows={3}
                      className="w-full p-3 bg-white border border-border rounded-md text-muted-foreground text-sm placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div className="flex gap-3 justify-end">
                    <Button
                      variant="outline"
                      className="border-border bg-transparent"
                      onClick={() => setSubmitOpen(false)}
                    >
                      Hủy
                    </Button>
                    <Button
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                      onClick={() => setSubmitOpen(false)}
                    >
                      Xác nhận & nộp
                    </Button>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={submissionDetailOpen} onOpenChange={setSubmissionDetailOpen}>
            <DialogContent className="sm:max-w-2xl">
              <DialogHeader>
                <DialogTitle>Chi tiết hồ sơ</DialogTitle>
              </DialogHeader>

              {submissionSelected && (
                <div className="space-y-6">
                  <div className="space-y-3">
                    <div className="text-sm font-semibold text-foreground">Thông tin thủ tục</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-sm font-medium text-foreground block mb-2">Mã hồ sơ</label>
                        <Input
                          readOnly
                          value={submissionSelected.id}
                          className="bg-white text-muted-foreground"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground block mb-2">Trạng thái</label>
                        <Input
                          readOnly
                          value={
                            submissionSelected.status === 'completed'
                              ? 'Hoàn thành'
                              : submissionSelected.status === 'in-progress'
                                ? 'Đang xử lý'
                                : 'Chưa xử lý'
                          }
                          className="bg-white text-muted-foreground"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="text-sm font-medium text-foreground block mb-2">Tên thủ tục</label>
                        <Input
                          readOnly
                          value={submissionSelected.title}
                          className="bg-white text-muted-foreground"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="text-sm font-semibold text-foreground">Địa bàn – địa chỉ</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-sm font-medium text-foreground block mb-2">Ngày nộp</label>
                        <Input readOnly value={submissionSelected.submitDate} className="bg-white text-muted-foreground" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground block mb-2">Ghi chú</label>
                        <Input
                          readOnly
                          value="(mock)"
                          className="bg-white text-muted-foreground"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button variant="outline" className="border-border bg-transparent" onClick={() => setSubmissionDetailOpen(false)}>
                      Đóng
                    </Button>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </div>
      )}

      {activeTab === 'search' && (
        <div className="space-y-4">
          <Card className="bg-card border-border p-6">
            <div className="max-w-xl mx-auto space-y-4">
              <div className="text-center">
                <div className="text-lg font-semibold text-foreground">Tra cứu hồ sơ</div>
                <div className="text-sm text-muted-foreground">Nhập mã hồ sơ và bấm “Tìm kiếm”</div>
              </div>

              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="VD: HS-2024-001"
                    className="pl-10 bg-white text-muted-foreground placeholder:text-muted-foreground/70"
                  />
                </div>
                <Button onClick={handleSearch} className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Tìm kiếm
                </Button>
              </div>
            </div>
          </Card>

          {searchPerformed && (
            <div className="space-y-3">
              {searchResults.length === 0 ? (
                <Card className="bg-card border-border p-4 text-center">
                  <p className="text-sm text-muted-foreground">Không tìm thấy kết quả phù hợp.</p>
                </Card>
              ) : (
                searchResults.map((item) => (
                  <Card key={item.id} className="bg-card border-border p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono bg-muted px-2 py-1 rounded">{item.id}</span>
                          <Badge
                            className={
                              item.status === 'completed'
                                ? 'bg-green-500/20 text-green-500 border-green-500/30'
                                : item.status === 'in-progress'
                                  ? 'bg-blue-500/20 text-blue-500 border-blue-500/30'
                                  : 'bg-gray-500/20 text-gray-500 border-gray-500/30'
                            }
                          >
                            {item.status === 'completed'
                              ? 'Hoàn thành'
                              : item.status === 'in-progress'
                                ? 'Đang xử lý'
                                : 'Chưa xử lý'}
                          </Badge>
                        </div>
                        <div className="mt-2 font-semibold text-foreground truncate">{item.title}</div>
                        <div className="mt-1 text-sm text-muted-foreground">Nộp: {item.submitDate}</div>
                      </div>

                      <Button
                        variant="outline"
                        className="border-border bg-transparent"
                        onClick={() => openSearchDetail(item)}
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

          <Dialog open={searchDetailOpen} onOpenChange={setSearchDetailOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Chi tiết hồ sơ</DialogTitle>
              </DialogHeader>
              {searchSelected && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">Mã hồ sơ</label>
                      <Input readOnly value={searchSelected.id} className="bg-white text-muted-foreground" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">Trạng thái</label>
                      <Input
                        readOnly
                        value={
                          searchSelected.status === 'completed'
                            ? 'Hoàn thành'
                            : searchSelected.status === 'in-progress'
                              ? 'Đang xử lý'
                              : 'Chưa xử lý'
                        }
                        className="bg-white text-muted-foreground"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-sm font-medium text-foreground block mb-2">Thủ tục</label>
                      <Input readOnly value={searchSelected.title} className="bg-white text-muted-foreground" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">Ngày nộp</label>
                      <Input readOnly value={searchSelected.submitDate} className="bg-white text-muted-foreground" />
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button variant="outline" className="border-border bg-transparent" onClick={() => setSearchDetailOpen(false)}>
                      Đóng
                    </Button>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </div>
      )}

      {activeTab === 'feedback' && (
        <div className="space-y-4">
          <div>
            <p className="text-muted-foreground mb-4">Chọn hồ sơ để gửi phản ánh:</p>
            {mySubmissions
              .filter((s) => s.status === 'completed')
              .map((submission) => (
                <Card
                  key={submission.id}
                  className="bg-card border-border p-4 hover:border-primary/50 transition"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-medium text-foreground truncate">{submission.title}</p>
                      <p className="text-xs text-muted-foreground">{submission.id}</p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-border bg-transparent"
                      onClick={() => openFeedbackModal(submission.id)}
                    >
                      Gửi phản ánh
                    </Button>
                  </div>
                </Card>
              ))}
            {mySubmissions.filter((s) => s.status === 'completed').length === 0 && (
              <Card className="bg-card border-border p-6 text-center">
                <p className="text-muted-foreground">Không có hồ sơ hoàn thành để gửi phản ánh</p>
              </Card>
            )}
          </div>

          <Dialog open={feedbackOpen} onOpenChange={setFeedbackOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Gửi phản ánh {feedbackCaseId ? `(${feedbackCaseId})` : ''}</DialogTitle>
              </DialogHeader>

              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-foreground mb-3">Đánh giá:</p>
                  <div className="flex gap-3">
                    {feedbackOptions.map((option) => (
                      <button
                        key={option.rating}
                        onClick={() => setFeedbackRating(option.rating)}
                        className={`text-3xl transition-transform hover:scale-110 ${
                          feedbackRating === option.rating ? 'scale-110' : 'opacity-50'
                        }`}
                        title={option.label}
                        type="button"
                      >
                        {option.emoji}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Bình luận (tùy chọn)</label>
                  <textarea
                    value={feedbackComment}
                    onChange={(e) => setFeedbackComment(e.target.value)}
                    placeholder="Chia sẻ ý kiến của bạn..."
                    className="w-full p-3 bg-white border border-border rounded-lg text-muted-foreground text-sm placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-primary"
                    rows={4}
                  />
                </div>

                <div className="flex gap-2">
                  <Button
                    disabled={!feedbackRating}
                    className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                    onClick={closeFeedbackModal}
                  >
                    Gửi phản ánh
                  </Button>
                  <Button
                    variant="outline"
                    className="border-border bg-transparent"
                    onClick={closeFeedbackModal}
                  >
                    Hủy
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      )}
    </div>
  );
}
