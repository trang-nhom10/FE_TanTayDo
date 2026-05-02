import React, { useState, useEffect } from "react";
import { message, Tag } from "antd";
import { getLich } from "../../../api/api";

export interface Appointment {
  id: number;
  name: string;
  date: string; // ngày tháng năm sinh
  phone: string;
  gmail: string;
  address: string;
  createdAt: string; // ngày đặt lịch khám
  doctorName: string;
  timeOpen: string; // giờ đặt lịch trong ngày createdAt
  note: string;
  status: string;
  fileUrl: string | null; // ẩn
}

const AdminLichHen: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<Appointment | null>(null);
  const [search, setSearch] = useState("");
  const [filterDate, setFilterDate] = useState("");

  const userProfile = JSON.parse(localStorage.getItem("user_profile") || "{}");
  const role = userProfile?.role ?? "ADMIN";

  const fetchLich = async () => {
    try {
      setLoading(true);
      const res = await getLich();
      const data = res?.data || res;
      setAppointments(Array.isArray(data) ? data : []);
    } catch {
      message.error("Không thể tải danh sách lịch hẹn");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLich();
  }, []);

  // lọc theo tên + ngày đặt lịch (createdAt)
  const filtered = appointments.filter((item) => {
    const matchSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.doctorName.toLowerCase().includes(search.toLowerCase());

    const matchDate = filterDate
      ? item.createdAt?.slice(0, 10) === filterDate
      : true;

    return matchSearch && matchDate;
  });

  const renderStatus = (status: string) => {
    switch (status) {
      case "CONFIRMED":
        return <Tag color="success">Đã xác nhận</Tag>;
      case "PENDING":
        return <Tag color="warning">Chờ duyệt</Tag>;
      case "CANCELLED":
        return <Tag color="error">Đã hủy</Tag>;
      default:
        return <Tag>{status}</Tag>;
    }
  };

  // format giờ từ "08:00:00" → "08:00"
  const formatTime = (time: string) => {
    if (!time) return "";
    return time.slice(0, 5);
  };

  // format ngày từ "2003-03-17" → "17/03/2003"
  const formatDate = (dateStr: string) => {
    if (!dateStr) return "";
    const [y, m, d] = dateStr.slice(0, 10).split("-");
    return `${d}/${m}/${y}`;
  };

  return (
    <div className="adm">
      <div className="adm-header">
        <div className="adm-header__left">
          <h1 className="adm-header__title">Quản lý lịch đặt</h1>
          <span className="adm-header__count">
            {appointments.length} lịch hẹn
          </span>
        </div>
      </div>

      <div className="adm-toolbar">
        {/* Ô tìm kiếm */}
        <div className="adm-search">
          <input
            className="adm-search__input"
            placeholder="Tìm theo tên khách hoặc bác sĩ..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Ô lọc ngày đặt lịch + nút X ngang hàng */}
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <input
            className="adm-search__input"
            type="date"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
            style={{ width: 150 }}
          />
          {filterDate && (
            <button
              onClick={() => setFilterDate("")}
              title="Xóa bộ lọc ngày"
              style={{
                cursor: "pointer",
                background: "none",
                border: "none",
                color: "#8fa3b3",
                fontSize: 16,
                lineHeight: 1,
                padding: 0,
                display: "flex",
                alignItems: "center",
              }}
            >
              ✕
            </button>
          )}
        </div>

        <span className="adm-toolbar__result">
          Quyền hạn: <b>{role}</b>
        </span>
      </div>

      <div className="adm-table-wrap">
        {loading ? (
          <div className="adm-table__loading">Đang tải...</div>
        ) : (
          <table className="adm-table">
            <thead>
              <tr>
                <th style={{ width: 48 }}>#</th>
                <th>Khách hàng</th>
                <th>SĐT / Email</th>
                <th>Bác sĩ phụ trách</th>
                <th>Ngày sinh</th>
                <th>Ngày đặt lịch</th>
                <th>Trạng thái</th>
                <th style={{ width: 100 }}>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item, i) => (
                <tr key={item.id} className="adm-table__row">
                  <td className="adm-table__idx">{i + 1}</td>
                  <td>
                    <div className="adm-table__name">{item.name}</div>
                    <div style={{ fontSize: "11px", color: "#8fa3b3" }}>
                      {item.address}
                    </div>
                  </td>
                  <td>
                    <div>{item.phone}</div>
                    <div className="adm-table__gmail">{item.gmail}</div>
                  </td>
                  <td>
                    <span style={{ fontWeight: 500, color: "#1a3a5c" }}>
                      BS. {item.doctorName}
                    </span>
                  </td>

                  {/* date = ngày tháng năm sinh */}
                  <td>{formatDate(item.date)}</td>

                  {/* createdAt = ngày đặt lịch, timeOpen = giờ đặt */}
                  <td>
                    <div>{formatDate(item.createdAt)}</div>
                    <div style={{ fontSize: "11px", color: "#5a6e7f" }}>
                      {formatTime(item.timeOpen)}
                    </div>
                  </td>

                  <td>{renderStatus(item.status)}</td>
                  <td>
                    <div className="adm-actions">
                      <button
                        className="adm-actions__btn adm-actions__btn--view"
                        onClick={() => setSelected(item)}
                        title="Xem chi tiết"
                      >
                        👁️
                      </button>
                      {role === "DOCTOR" && (
                        <button
                          className="adm-actions__btn adm-actions__btn--delete"
                          title="Hủy lịch"
                        >
                          🗑️
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal Xem chi tiết */}
      {selected && (
        <div className="adm-overlay" onClick={() => setSelected(null)}>
          <div
            className="adm-modal adm-modal--view"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="adm-modal__header">
              <h2>Chi tiết lịch hẹn</h2>
              <button
                className="adm-modal__close"
                onClick={() => setSelected(null)}
              >
                ✕
              </button>
            </div>
            <div className="adm-modal__body">
              <div className="adm-view">
                <div
                  className="adm-view__right"
                  style={{ gridColumn: "span 2" }}
                >
                  <div
                    className="adm-view__desc"
                    style={{ display: "flex", alignItems: "center" }}
                  >
                    <span className="adm-view__desc-num">i</span>
                    <b>Ghi chú:</b>&nbsp;{selected.note || "Không có ghi chú"}
                  </div>
                  <div style={{ marginTop: "15px" }}>
                    <p>
                      <b>Khách hàng:</b> {selected.name}
                    </p>
                    <p>
                      <b>Địa chỉ:</b> {selected.address}
                    </p>
                    <p>
                      <b>Ngày sinh:</b> {formatDate(selected.date)}
                    </p>
                    <p>
                      <b>Ngày đặt lịch:</b> {formatDate(selected.createdAt)} lúc{" "}
                      {formatTime(selected.timeOpen)}
                    </p>
                    <p>
                      <b>Trạng thái:</b> {selected.status}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="adm-modal__footer">
              <button
                className="adm-btn adm-btn--ghost"
                onClick={() => setSelected(null)}
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminLichHen;
