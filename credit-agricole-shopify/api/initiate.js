const crypto = require('crypto');

module.exports = async (req, res) => {
    // TWOJE DANE
    const PSP = 'PSP2014098';
    const PASSWORD = process.env.CA_PASSWORD || 'TwojeHaslo123'; // Ustaw w Vercel
    
    // Pobierz dane z URL
    const urlParams = new URL(req.url, `http://${req.headers.host}`).searchParams;
    
    // Dane zamówienia z Shopify
    const orderNumber = urlParams.get('order_number') || urlParams.get('order') || 'TEST123';
    const email = urlParams.get('email') || 'test@example.com';
    const totalPrice = urlParams.get('total') || '100.00';
    const items = urlParams.get('items') || '';
    
    // Parsuj produkty
    let lineItems = [];
    try {
        if (items) {
            lineItems = JSON.parse(decodeURIComponent(items));
        }
    } catch (e) {
        // Jeśli błąd parsowania, użyj domyślnych
        lineItems = [{
            name: 'Zamówienie',
            quantity: 1,
            price: totalPrice
        }];
    }
    
    // Jeśli brak produktów, stwórz domyślny
    if (lineItems.length === 0) {
        lineItems = [{
            name: 'Zamówienie ' + orderNumber,
            quantity: 1,
            price: totalPrice
        }];
    }
    
    // Generowanie randomizera
    const randomizer = Math.random().toString(36).substring(2, 15) + 
                       Math.random().toString(36).substring(2, 15);
    
    // Formatowanie kwoty
    const creditAmount = parseFloat(totalPrice).toFixed(2);
    
    // Pierwszy produkt do hasha
    const firstItemName = lineItems[0].name.substring(0, 40);
    const firstItemPrice = parseFloat(lineItems[0].price).toFixed(2);
    
    // Generowanie hash SHA256
    const hashType = '1'; // SHA256
    const toHash = PSP + 'RAT' + hashType + creditAmount + 
                   firstItemName + firstItemPrice + randomizer + PASSWORD;
    const hash = crypto.createHash('sha256').update(toHash).digest('hex');
    
    // Przygotuj dane formularza
    const formData = {
        'PARAM_TYPE': 'RAT',
        'PARAM_PROFILE': PSP,
        'POST_ATTR': '1',
        'email.address': email,
        'cart.orderNumber': orderNumber,
        'PARAM_CREDIT_AMOUNT': creditAmount,
        'PARAM_AUTH': '1',
        'PARAM_HASH': hash,
        'randomizer': randomizer
    };
    
    // Dodaj produkty
    lineItems.forEach((item, index) => {
        formData[`cart.itemName${index + 1}`] = item.name.substring(0, 40);
        formData[`cart.itemQty${index + 1}`] = (item.quantity || 1).toString();
        formData[`cart.itemPrice${index + 1}`] = parseFloat(item.price).toFixed(2);
    });
    
    // Sprawdź czy jest shipping
    const shipping = urlParams.get('shipping');
    if (shipping && parseFloat(shipping) > 0) {
        const shippingIndex = lineItems.length + 1;
        formData[`cart.itemName${shippingIndex}`] = 'Przesyłka';
        formData[`cart.itemQty${shippingIndex}`] = '1';
        formData[`cart.itemPrice${shippingIndex}`] = parseFloat(shipping).toFixed(2);
    }
    
    // Generuj pola formularza HTML
    const formFields = Object.entries(formData).map(([key, value]) => 
        `<input type="hidden" name="${key}" value="${value}"/>`
    ).join('\n');
    
    // HTML z auto-submit
    const html = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Przekierowanie do Credit Agricole...</title>
            <meta charset="UTF-8">
            <style>
                body {
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                    margin: 0;
                    background: linear-gradient(135deg, #00539f 0%, #00305a 100%);
                }
                .container {
                    text-align: center;
                    padding: 40px;
                    background: white;
                    border-radius: 12px;
                    box-shadow: 0 10px 40px rgba(0,0,0,0.2);
                    max-width: 400px;
                }
                .logo {
                    margin-bottom: 20px;
                }
                h2 {
                    color: #333;
                    margin-bottom: 10px;
                    font-size: 24px;
                }
                p {
                    color: #666;
                    margin-bottom: 20px;
                }
                .spinner {
                    border: 3px solid #f3f3f3;
                    border-top: 3px solid #00539f;
                    border-radius: 50%;
                    width: 50px;
                    height: 50px;
                    animation: spin 1s linear infinite;
                    margin: 20px auto;
                }
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
                .order-info {
                    background: #f8f9fa;
                    padding: 15px;
                    border-radius: 8px;
                    margin: 20px 0;
                }
                .order-info strong {
                    color: #00539f;
                }
                .manual-submit {
                    margin-top: 20px;
                    padding: 12px 30px;
                    background: #00539f;
                    color: white;
                    border: none;
                    border-radius: 6px;
                    cursor: pointer;
                    font-size: 16px;
                    font-weight: 500;
                    transition: background 0.3s;
                }
                .manual-submit:hover {
                    background: #00305a;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="logo">
                    <img src="https://ewniosek.credit-agricole.pl/eWniosek/res/buttons/inst_md_comp.png" 
                         alt="Credit Agricole Raty" style="height: 40px;">
                </div>
                <h2>Przekierowanie do systemu ratalnego</h2>
                <div class="spinner"></div>
                <p>Za chwilę zostaniesz przekierowany do formularza wniosku kredytowego Credit Agricole...</p>
                
                <div class="order-info">
                    <p>Zamówienie: <strong>${orderNumber}</strong></p>
                    <p>Kwota: <strong>${creditAmount} PLN</strong></p>
                </div>
                
                <p style="font-size: 12px; color: #999;">
                    Jeśli nie nastąpi automatyczne przekierowanie:
                </p>
                <button class="manual-submit" onclick="document.getElementById('creditForm').submit()">
                    Kliknij tutaj aby kontynuować
                </button>
            </div>
            
            <form id="creditForm" action="https://ewniosek.credit-agricole.pl/eWniosek/ewniosek.jsp" 
                  method="POST" style="display: none;">
                ${formFields}
            </form>
            
            <script>
                // Automatyczne przekierowanie po 2 sekundach
                setTimeout(function() {
                    document.getElementById('creditForm').submit();
                }, 2000);
            </script>
        </body>
        </html>
    `;
    
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.status(200).send(html);
};