// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
use rand::RngCore;

pub fn hex_id() -> String {
    let mut bytes = [0_u8; 16];
    rand::rng().fill_bytes(&mut bytes);
    hex::encode(bytes)
}
