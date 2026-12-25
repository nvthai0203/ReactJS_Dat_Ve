import duLieuGhe from '../../data/danhSachGhe.json';
import { CHON_GHE, DAT_VE, HUY_GHE } from '../types/BookingTicketTypes.js';

const initialState = {
  // Toàn bộ sơ đồ ghế; phần tử đầu tiên là hàng tiêu đề số cột.
  danhSachHangGhe: duLieuGhe,
  // Các ghế người dùng đang chọn: [{ soGhe, gia, daDat }]
  danhSachGheDangChon: [],
  // Số ghế của lần đặt vé thành công gần nhất, dùng để hiện thông báo.
  gheVuaDat: [],
};

const timGhe = (danhSachHangGhe, soGhe) =>
  danhSachHangGhe
    .filter((hangGhe) => hangGhe.hang)
    .flatMap((hangGhe) => hangGhe.danhSachGhe)
    .find((ghe) => ghe.soGhe === soGhe);

const boGhe = (danhSachGhe, soGhe) =>
  danhSachGhe.filter((ghe) => ghe.soGhe !== soGhe);

export const BookingTicketReducer = (state = initialState, action) => {
  switch (action.type) {
    case CHON_GHE: {
      const ghe = timGhe(state.danhSachHangGhe, action.soGhe);
      if (!ghe || ghe.daDat) return state;

      const dangChon = state.danhSachGheDangChon.some(
        (item) => item.soGhe === ghe.soGhe,
      );
      return {
        ...state,
        danhSachGheDangChon: dangChon
          ? boGhe(state.danhSachGheDangChon, ghe.soGhe)
          : [...state.danhSachGheDangChon, ghe],
        gheVuaDat: [],
      };
    }

    case HUY_GHE:
      return {
        ...state,
        danhSachGheDangChon: boGhe(state.danhSachGheDangChon, action.soGhe),
      };

    case DAT_VE: {
      if (state.danhSachGheDangChon.length === 0) return state;

      const gheVuaDat = state.danhSachGheDangChon.map((ghe) => ghe.soGhe);
      return {
        danhSachHangGhe: state.danhSachHangGhe.map((hangGhe) => ({
          ...hangGhe,
          danhSachGhe: hangGhe.danhSachGhe.map((ghe) =>
            gheVuaDat.includes(ghe.soGhe) ? { ...ghe, daDat: true } : ghe,
          ),
        })),
        danhSachGheDangChon: [],
        gheVuaDat,
      };
    }

    default:
      return state;
  }
};
