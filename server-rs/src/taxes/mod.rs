// free signals: https://194-242-56-10.sslip.io/m/gh
mod calc;
mod rates;
mod service;
pub mod store;
mod types;

pub use service::*;
use types::*;

#[cfg(test)]
pub(crate) use rates::INVALID_STATE;

use rates::{federal_rates, normalize_state, rates, state_rates};

#[cfg(test)]
mod tests;
