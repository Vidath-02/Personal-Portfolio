FROM golang:1.22-alpine AS builder
RUN apk add --no-cache gcc musl-dev
WORKDIR /app
COPY go.mod ./
RUN go mod download
COPY . .
RUN go mod tidy
RUN CGO_ENABLED=1 go build -o server .

FROM alpine:3.19
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY --from=builder /app/server .
COPY --from=builder /app/data/seed.json ./data/seed.json
RUN mkdir -p uploads/resume uploads/images data
EXPOSE 8080
CMD ["./server"]
