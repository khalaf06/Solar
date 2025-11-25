-- SQL Server compatible version of create tables

-- Create users table for authentication
IF NOT EXISTS (SELECT 1 FROM sys.tables WHERE name = 'users' AND schema_id = SCHEMA_ID('dbo'))
BEGIN
CREATE TABLE dbo.users (
  id INT IDENTITY(1,1) PRIMARY KEY,
  username NVARCHAR(255) UNIQUE NOT NULL,
  password_hash NVARCHAR(255) NOT NULL,
  email NVARCHAR(255) UNIQUE NOT NULL,
  created_at DATETIME2 DEFAULT SYSUTCDATETIME()
);
END

-- Create sensor_readings table to store data from ESP32
IF NOT EXISTS (SELECT 1 FROM sys.tables WHERE name = 'sensor_readings' AND schema_id = SCHEMA_ID('dbo'))
BEGIN
CREATE TABLE dbo.sensor_readings (
  id INT IDENTITY(1,1) PRIMARY KEY,
  temperature DECIMAL(5,2) NOT NULL,
  humidity DECIMAL(5,2) NOT NULL,
  power DECIMAL(8,3) NOT NULL,
  reading_at DATETIME2 DEFAULT SYSUTCDATETIME()
);
END

-- Create anomalies table to store detected anomalies
IF NOT EXISTS (SELECT 1 FROM sys.tables WHERE name = 'anomalies' AND schema_id = SCHEMA_ID('dbo'))
BEGIN
CREATE TABLE dbo.anomalies (
  id INT IDENTITY(1,1) PRIMARY KEY,
  sensor_reading_id INT NULL,
  severity NVARCHAR(50) NOT NULL,
  temperature DECIMAL(5,2) NULL,
  humidity DECIMAL(5,2) NULL,
  power DECIMAL(8,3) NULL,
  error_ratio DECIMAL(5,2) NULL,
  detected_at DATETIME2 DEFAULT SYSUTCDATETIME(),
  email_sent BIT DEFAULT 0,
  CONSTRAINT FK_anomalies_sensor_reading FOREIGN KEY (sensor_reading_id) REFERENCES dbo.sensor_readings(id)
);
END

-- Create system_status table to track the last check
IF NOT EXISTS (SELECT 1 FROM sys.tables WHERE name = 'system_status' AND schema_id = SCHEMA_ID('dbo'))
BEGIN
CREATE TABLE dbo.system_status (
  id INT IDENTITY(1,1) PRIMARY KEY,
  status NVARCHAR(50) NOT NULL,
  last_check DATETIME2 DEFAULT SYSUTCDATETIME(),
  updated_at DATETIME2 DEFAULT SYSUTCDATETIME()
);
END

-- Insert default admin user (password: admin123) if it does not exist
IF NOT EXISTS (SELECT 1 FROM dbo.users WHERE username = 'admin')
BEGIN
INSERT INTO dbo.users (username, password_hash, email)
VALUES ('admin', '$2a$10$rXg3O8x5L.ZR9L2qEYxE4eLvXxqYXYmXqZ0vQmYqDmqGmqGmqGmqG', 'admin@solarguard.com');
END

-- Insert initial system status if table is empty
IF NOT EXISTS (SELECT 1 FROM dbo.system_status)
BEGIN
INSERT INTO dbo.system_status (status, last_check)
VALUES ('Normal', SYSUTCDATETIME());
END
