module.exports = async (req, res) => {
    const urlParams = new URL(req.url, `http://${req.headers.host}`).searchParams;
    const orderNumber = urlParams.get('orderNumber') || 'Nieznany';
    
    const html = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Sukces - Credit Agricole</title>
            <meta charset="UTF-8">
            <style>
                body {
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                    max-width: 600px;
                    margin: 50px auto;
                    padding: 20px;
                    background: #f5f5f5;
                }
                .container {
                    background: white;
                    padding: 40px;
                    border-radius: 12px;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                }
                .success-icon {
                    width: 80px;
                    height: 80px;
                    background: #4caf50;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto 30px;
                    font-size: 40px;
                    color: white;
                }
                h1 {
                    color: #4caf50;
                    text-align: center;
                    margin-bottom: 20px;
                }
                p {
                    color: #333;
                    line-height: 1.6;
                    margin-bottom: 15px;
                }
                .order-box {
                    background: #f8f9fa;
                    padding: 20px;
                    border-radius: 8px;
                    margin: 20px 0;
                    text-align: center;
                }
                .button {
                    display: block;
                    width: 250px;
                    margin: 30px auto 0;
                    padding: 14px 20px;
                    background: #00539f;
                    color: white;
                    text-decoration: none;
                    border-radius: 6px;
                    text-align: center;
                    font-weight: 500;
                    transition: background 0.3s;
                }
                .button:hover {
                    background: #00305a;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="success-icon">✓</div>
                <h1>Dziękujemy za złożenie wniosku!</h1>
                
                <p><strong>Umowa wpłynęła do naszego systemu.</strong></p>
                <p>Po zakończeniu weryfikacji potwierdzenie otrzymasz w kolejnym e-mailu.</p>
                
                <div class="order-box">
                    <p style="margin: 0;">Numer zamówienia:</p>
                    <p style="font-size: 24px; font-weight: bold; color: #00539f; margin: 10px 0;">
                        ${orderNumber}
                    </p>
                </div>
                
                <p style="font-size: 14px; color: #666; text-align: center;">
                    Twoje zamówienie zostanie zrealizowane po pozytywnej weryfikacji wniosku kredytowego.
                    Proces weryfikacji zazwyczaj trwa do 15 minut.
                </p>
                
                <a href="${process.env.SHOP_URL || '/'}" class="button">
                    Powrót do sklepu
                </a>
            </div>
        </body>
        </html>
    `;
    
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.status(200).send(html);
};