# BackendHealthCheck - Príklady použitia

## Základné použitie

BackendHealthCheck komponent automaticky kontroluje dostupnosť backendu každých 5 sekúnd a zobrazuje príslušné obrazovky.

### V routes.tsx (už implementované)

```tsx
import BackendHealthCheck from './components/BackendHealthCheck';

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <BackendHealthCheck 
        healthCheckUrl="/api/health" 
        pollingInterval={5000}
      >
        <MainApp />
      </BackendHealthCheck>
    ),
  },
]);
```

## Konfigurácia

### Props

- `healthCheckUrl` (string, default: '/api/health'): URL endpoint pre health check
- `pollingInterval` (number, default: 5000): Interval v milisekundách medzi kontrolami
- `children` (ReactNode): Aplikácia ktorá sa zobrazí ak je backend dostupný

### Príklady konfigurácie

```tsx
// Kontrola každých 10 sekúnd
<BackendHealthCheck pollingInterval={10000}>
  <MainApp />
</BackendHealthCheck>

// Vlastný health check endpoint
<BackendHealthCheck healthCheckUrl="https://api.tuke.sk/health">
  <MainApp />
</BackendHealthCheck>

// Rýchlejšia kontrola (každé 2 sekundy)
<BackendHealthCheck pollingInterval={2000}>
  <MainApp />
</BackendHealthCheck>
```

## Backend implementácia

### Príklad Express.js health check endpointu

```javascript
// server.js
app.get('/api/health', (req, res) => {
  res.status(200).json({ 
    status: 'ok', 
    timestamp: new Date().toISOString() 
  });
});
```

### Príklad Spring Boot health check

```java
@RestController
@RequestMapping("/api")
public class HealthController {
    
    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        Map<String, String> response = new HashMap<>();
        response.put("status", "ok");
        response.put("timestamp", Instant.now().toString());
        return ResponseEntity.ok(response);
    }
}
```

### Príklad FastAPI health check

```python
from fastapi import FastAPI
from datetime import datetime

app = FastAPI()

@app.get("/api/health")
async def health_check():
    return {
        "status": "ok",
        "timestamp": datetime.now().isoformat()
    }
```

## Stavy aplikácie

### 1. Initial Loading (prvá kontrola)
- Zobrazí LoadingPage s textom "Kontrolujem pripojenie k serveru..."

### 2. Backend Available
- Zobrazí normálnu aplikáciu (MainApp)
- Polling pokračuje na pozadí každých 5 sekúnd

### 3. Backend Unavailable
- Zobrazí BackendUnavailable stránku s červenou ikonou
- Automaticky pokračuje v kontrole každých 5 sekúnd
- Používateľ môže manuálne kliknúť na "Skúsiť znova"
- Zobrazuje animované "Kontrolujem spojenie..." počas aktívnej kontroly

### 4. Automatické obnovenie
- Keď backend opäť začne reagovať, automaticky sa prepne späť na MainApp

## Testovanie

### Simulácia nedostupného backendu

V `BackendHealthCheck.tsx` môžete dočasne upraviť fetch volanie:

```tsx
// Simulovať vždy nedostupný backend
const checkBackendHealth = async () => {
  setIsChecking(true);
  try {
    throw new Error('Simulated backend failure');
  } catch (error) {
    setIsBackendAvailable(false);
  } finally {
    setIsChecking(false);
  }
};

// Simulovať náhodné zlyhania (50% šanca)
const checkBackendHealth = async () => {
  setIsChecking(true);
  await new Promise(resolve => setTimeout(resolve, 1000));
  setIsBackendAvailable(Math.random() > 0.5);
  setIsChecking(false);
};
```

## Výhody

✅ Automatická detekcia výpadkov backendu
✅ Automatické obnovenie po oprave
✅ Používateľsky prívetivé error správy v slovenčine
✅ TUKE branding a farby
✅ Manuálne aj automatické retry
✅ Vizuálna spätná väzba počas kontroly
✅ Tipy pre riešenie problémov

## Poznámky

- Timeout pre health check je nastavený na 4 sekundy
- Polling beží iba keď je komponent mounted
- Pri unmount sa automaticky vyčistia intervaly
- V produkcii zmeňte `/api/health` na skutočný endpoint vášho backendu
