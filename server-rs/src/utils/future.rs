// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
use std::{future::Future, pin::Pin};

pub type BoxFuture<'a, T> = Pin<Box<dyn Future<Output = T> + Send + 'a>>;
