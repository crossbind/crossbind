// Pin each platform manifest separately for Docker engines that keep one architecture per tag.
export const images = {
    arm64: 'public.ecr.aws/lambda/nodejs:24@sha256:e45cf3ffbc9646564e6685b1837d21257a4697c3246388575c01b720996bf88d',
    amd64: 'public.ecr.aws/lambda/nodejs:24@sha256:4beece48100cec054ed2894c202b97f0eb8a18144497bff59f09c537dd420839',
};
