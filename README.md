# Match Me

## Set JWT_SECRET before run the app

1. Run 
```bash
./setup.sh
```
2. Edit .env to replace placeholder

3. Run `./setup.sh` again → ✅ Export the real values

## Run Backend

`mvn spring-boot:run`

This will run on [port 8080](http://localhost:8080)

OpenAPI Specification: http://localhost:8080/v3/api-docs.yaml

Open swagger UI: http://localhost:8080/swagger-ui/index.html

## Run Frontend for development
In case you make any changes to frontend, this would help auto reload them. 
This will be running on a different port than 8080.

```bash
cd frontend
npm install
npm start
```

### Resources

- [Implementing Swagger with SpringBoot](https://medium.com/@ruwanpradeep9911/implementing-swagger-with-spring-boot-a-step-by-step-guide-4b121e607bd1)
- For adding react and configuring maven to add frontend: [CRUD Application With React](https://www.baeldung.com/spring-boot-react-crud)


dummy-jwt-token-for-string@gmail.com