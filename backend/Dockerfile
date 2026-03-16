FROM golang:1.22-alpine AS builder
WORKDIR /app
COPY go.mod ./
RUN go mod download
COPY . .
RUN go mod tidy
RUN CGO_ENABLED=0 go build -o server .

FROM alpine:3.19
WORKDIR /app
COPY --from=builder /app/server .
COPY --from=builder /app/data/seed.json ./data/seed.json
RUN mkdir -p uploads/resume uploads/images data
EXPOSE 8080
CMD ["./server"]
