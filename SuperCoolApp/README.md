# SuperCoolApp

The ASP.NET Core host uses .NET 10. The Angular frontend uses Node 22.22.3,
24.15.0 (or later within those release lines), or Node 26+.

From this directory:

- `npm ci --ignore-scripts` installs the locked frontend dependencies.
- `npm test -- --watch=false` runs the Angular tests.
- `npm run build` builds the frontend into `wwwroot`.
- `dotnet run` starts the ASP.NET Core host. Run the frontend build first to serve the UI.
- `dotnet publish -c Release` installs/builds the frontend and publishes the combined app.

The API endpoint is `GET /api/values`. Project and keyword-list data remain in
the browser's local storage under the existing key.
