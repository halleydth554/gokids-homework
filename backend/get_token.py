"""Chạy 1 lần trên máy giáo viên để lấy refresh token và tạo thư mục video."""
from google_auth_oauthlib.flow import InstalledAppFlow
from googleapiclient.discovery import build

flow = InstalledAppFlow.from_client_secrets_file(
    "client_secret.json", ["https://www.googleapis.com/auth/drive.file"])
c = flow.run_local_server(port=0)
folder = build("drive", "v3", credentials=c).files().create(
    body={"name": "Video hoc sinh", "mimeType": "application/vnd.google-apps.folder"},
    fields="id").execute()
print(f"GOOGLE_CLIENT_ID={c.client_id}\nGOOGLE_CLIENT_SECRET={c.client_secret}")
print(f"GOOGLE_REFRESH_TOKEN={c.refresh_token}\nDRIVE_FOLDER_ID={folder['id']}")
