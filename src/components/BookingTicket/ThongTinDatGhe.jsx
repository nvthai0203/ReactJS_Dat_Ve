import { useDispatch, useSelector } from 'react-redux';
import {
  datVeAction,
  huyGheAction,
} from '../../redux/actions/BookingTicketActions.js';

const dinhDangTien = (soTien) => soTien.toLocaleString('vi-VN');

export default function ThongTinDatGhe() {
  const dispatch = useDispatch();
  const { danhSachGheDangChon, gheVuaDat } = useSelector(
    (state) => state.BookingTicketReducer,
  );
  const tongTien = danhSachGheDangChon.reduce((tong, ghe) => tong + ghe.gia, 0);

  return (
    <aside className="thongTin">
      <h2 className="thongTin__tieuDe">Danh sách ghế bạn chọn</h2>

      <ul className="chuThich">
        <li>
          <span className="ghe gheDuocChon" /> Ghế đã đặt
        </li>
        <li>
          <span className="ghe gheDangChon" /> Ghế đang chọn
        </li>
        <li>
          <span className="ghe" /> Ghế chưa đặt
        </li>
      </ul>

      <table className="bangGhe">
        <thead>
          <tr>
            <th>Số ghế</th>
            <th>Giá</th>
            <th>Hủy</th>
          </tr>
        </thead>
        <tbody>
          {danhSachGheDangChon.length === 0 && (
            <tr>
              <td colSpan={3} className="bangGhe__trong">
                Bạn chưa chọn ghế nào
              </td>
            </tr>
          )}
          {danhSachGheDangChon.map((ghe) => (
            <tr key={ghe.soGhe} className="bangGhe__ghe">
              <td>{ghe.soGhe}</td>
              <td>{dinhDangTien(ghe.gia)}</td>
              <td>
                <button
                  type="button"
                  className="nutHuy"
                  aria-label={`Hủy ghế ${ghe.soGhe}`}
                  onClick={() => dispatch(huyGheAction(ghe.soGhe))}
                >
                  ✕
                </button>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th>Tổng tiền</th>
            <td className="tongTien">{dinhDangTien(tongTien)}</td>
            <td />
          </tr>
        </tfoot>
      </table>

      <button
        type="button"
        className="nutDatVe"
        disabled={danhSachGheDangChon.length === 0}
        onClick={() => dispatch(datVeAction())}
      >
        Đặt vé
      </button>

      <p className="thongBao" role="status">
        {gheVuaDat.length > 0 && `Đặt vé thành công: ${gheVuaDat.join(', ')}`}
      </p>
    </aside>
  );
}
