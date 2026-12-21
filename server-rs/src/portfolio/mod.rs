// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
mod analysis;
mod sync;
mod types;

pub(crate) mod store;

pub use analysis::analyze;
pub use sync::ReportSyncer;
pub use types::{AnalysisHolding, AnalysisReport, AnalysisSlice, HoldingsFilter};

#[cfg(test)]
mod tests;
