import { useDispatch, useSelector } from 'react-redux';
import { chonGheAction } from '../../redux/actions/BookingTicketActions.js';

export default function HangGhe({ hangGhe }) {
  const dispatch = useDispatch();
  const danhSachGheDangChon = useSelector(
    (state) => state.BookingTicketReducer.danhSachGheDangChon,
  );

  // Hàng không có tên là hàng tiêu đề, chỉ hiển thị số cột.
  if (!hangGhe.hang) {
    return (
      <div className="hangGhe" aria-hidden="true">
        <span />
        {hangGhe.danhSachGhe.map((cot) => (
          <span key={cot.soGhe} className="rowNumber">
            {cot.soGhe}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className="hangGhe">
      <span className="firstChar">{hangGhe.hang}</span>
      {hangGhe.danhSachGhe.map((ghe, index) => {
        const dangChon = danhSachGheDangChon.some(
          (item) => item.soGhe === ghe.soGhe,
        );
        let className = 'ghe';
        if (ghe.daDat) className += ' gheDuocChon';
        else if (dangChon) className += ' gheDangChon';

        return (
          <button
            key={ghe.soGhe}
            type="button"
            className={className}
            disabled={ghe.daDat}
            aria-pressed={dangChon}
            aria-label={`Ghế ${ghe.soGhe}${ghe.daDat ? ' (đã đặt)' : ''}`}
            onClick={() => dispatch(chonGheAction(ghe.soGhe))}
          >
            {index + 1}
          </button>
        );
      })}
    </div>
  );
}
