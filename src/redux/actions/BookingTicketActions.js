import { CHON_GHE, DAT_VE, HUY_GHE } from '../types/BookingTicketTypes.js';

// Bấm vào một ghế trên sơ đồ: chưa chọn thì chọn, đang chọn thì bỏ chọn.
export const chonGheAction = (soGhe) => ({ type: CHON_GHE, soGhe });

// Bấm nút hủy ở bảng danh sách ghế.
export const huyGheAction = (soGhe) => ({ type: HUY_GHE, soGhe });

// Xác nhận đặt toàn bộ ghế đang chọn.
export const datVeAction = () => ({ type: DAT_VE });
