# AWS Portfolio Infrastructure with Terraform

A cloud infrastructure project simulating AWS services using LocalStack and Terraform.

## Architecture

- **S3** — Static website hosting
- **DynamoDB** — NoSQL database for portfolio data
- **Lambda** — Serverless API function
- **IAM** — Role-based access control
- **Terraform** — Infrastructure as Code (IaC)

## Technologies Used

- Terraform v1.7.0
- AWS CLI v2
- LocalStack v3.0
- Node.js (Lambda runtime)
- Docker

## How to Run

### Prerequisites
- Docker
- Terraform
- AWS CLI

### Setup LocalStack
```bash
docker run --rm -it \
  -p 4566:4566 \
  -p 4510-4559:4510-4559 \
  -v /var/run/docker.sock:/var/run/docker.sock \
  localstack/localstack:3.0
```

### Deploy Infrastructure
```bash
terraform init
terraform apply
```

### Test Services
```bash
# Test S3
aws --endpoint-url=http://localhost:4566 s3 ls

# Test DynamoDB
aws --endpoint-url=http://localhost:4566 dynamodb list-tables --region us-east-1

# Test Lambda
aws --endpoint-url=http://localhost:4566 lambda invoke \
  --function-name portfolio-api \
  --region us-east-1 \
  output.json && cat output.json
```

## Author
Ahmad | AWS Cloud Engineer
