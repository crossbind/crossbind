pub fn rust_half(value: i32) -> Result<i32, String> {
    if value % 2 != 0 {
        return Err("expected an even number".to_string());
    }
    Ok(value / 2)
}

pub fn rust_echo(text: &str) -> String {
    text.to_string()
}

pub fn rust_bytes(bytes: &[u8]) -> Vec<u8> {
    bytes.to_vec()
}
