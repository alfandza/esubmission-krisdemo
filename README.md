# Esubmission KRISDEMO

This is a test based on submission

## How to set up

### Manual

This test uses .env file, copy from .env.example and rename it to .env

```
requester_username= //Requester Username
requester_password= //Requester Password
approver_username= //Approver Username
approver_password= //Approver Password
```

To set up and run manually, you have to do this command

```bash
npm install
npx playwright install
```

```bash
npx playwright run
```

### CI (GitHub Action)

This test can run CI, but if you want to set up manually on your repository, you must go to Settings -> Secrets and Variable -> Actions -> Add Repository Secrets with `Name` same as .env name and `Secret` is same as .env value