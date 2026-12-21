# RentLine frontend

React app for RentLine. Open this `FE` folder in Visual Studio Code. This folder is its own Git repository, so Source Control lists frontend files only. The backend solution is `BE\RentLine.slnx` and has its own Git repository.

```powershell
cd FE
npm install
npm start
```

The app runs at `http://localhost:5173` and calls `http://localhost:5080/api`. Start the backend with `dotnet run --project BE\RentLine -- swagger` from the repo root.
