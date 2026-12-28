use fastly::{Error, Request, Response};
use std::io::Read;

#[fastly::main]
fn main(mut request: Request) -> Result<Response, Error> {
    if request.get_method().as_str() != "POST" {
        return Ok(Response::from_status(405).with_body("Expected POST"));
    }
    let mut data = Vec::new();
    request.take_body().take(4097).read_to_end(&mut data)?;
    if data.len() > 4096 {
        return Ok(Response::from_status(413).with_body("Body too large"));
    }
    data.reverse();
    Ok(Response::from_status(200).with_body(data))
}
