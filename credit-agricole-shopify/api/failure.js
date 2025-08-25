module.exports = async (req, res) => {
    const urlParams = new URL(req.url, `http://${req.headers.host}`).searchParams;
    const orderNumber = urlParams.get('orderNumber') || 'Nieznany';
    
    const html = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Wniosek odrzucony - Credit Agricole</title>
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
                .error-icon {
                    width: 80px;
                    height: 80px;
                    background: #f44336;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto 30px;
                    font-size: 40px;
                    color: white;
                }
                h1 {
                    color: #f44336;
                    text-align: center;
                    margin-bottom: 20px;
                }
                p {
                    color: #333;
                    line-height: 1.6;
                    margin-bottom: 15px;
                    text-align: center;
                }
                .order-box {
                    background: #fff3e0;
                    padding: 20px;
                    border-radius: 8px;
                    margin: 20px 0;
                    text-align: center;
                    border: 1px solid #ffcc80;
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
                .info-text {
                    background: #e3f2fd;
                    padding: 15px;
                    border-radius: 6px;
                    margin-top: 20px;
                    font-size: 14px;
                    color: #1976d2;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="error-icon">✕</div>
                <h1>Wniosek został odrzucony</h1>
                
                <p>Niestety, Twój wniosek o kredyt ratalny nie został zaakceptowany.</p>
                
                <div class="order-box">
                    <p style="margin: 0;">Numer zamówienia:</p>
                    <p style="font-size: 24px; font-weight: bold; color: #ff9800; margin: 10px 0;">
                        ${orderNumber}
                    </p>
                </div>
                
                <p><strong>Co dalej?</strong></p>
                <p>Skontaktuj się ze sklepem i wybierz inną metodę płatności.</p>
                
                <div class="info-text">
                    💡 <strong>Wskazówka:</strong> Możesz wrócić do swojego koszyka i wybrać 
                    płatność przelewem, kartą lub inną dostępną metodą.
                </div>
                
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