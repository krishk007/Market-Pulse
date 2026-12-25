# Market Pulse
Educational simulated market dashboard. Signals are moving-average trends, not validated forecasts.

Windows CMD (Python installed):
```
python -m venv venv
venv\Scripts\activate
python -m pip install -r requirements.txt
python app.py
```
Open http://127.0.0.1:5000. Stop with Ctrl+C.

For Linux hosting: build `pip install -r requirements.txt`; start `gunicorn app:app`.
GitHub Pages cannot run Flask. Deploy the backend to a Python web service.
