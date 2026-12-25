import { useSelector } from 'react-redux';
import HangGhe from './HangGhe.jsx';
import ThongTinDatGhe from './ThongTinDatGhe.jsx';
import './BookingTicket.css';

export default function BookingTicket() {
  const danhSachHangGhe = useSelector(
    (state) => state.BookingTicketReducer.danhSachHangGhe,
  );

  return (
    <div className="bookingMovie">
      <main className="bookingMovie__content">
        <section className="soDoGhe">
          <h1 className="tieuDe">Đặt vé xem phim Cyberlearn.vn</h1>
          <p className="screenLabel">Màn hình</p>
          <div className="screen" />
          {danhSachHangGhe.map((hangGhe) => (
            <HangGhe key={hangGhe.hang || 'tieu-de'} hangGhe={hangGhe} />
          ))}
        </section>
        <ThongTinDatGhe />
      </main>
    </div>
  );
}
