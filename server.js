const express = require('express');
const stripe = require('stripe')('sk_test_51TPKIbFp3uUhQoIr75uX16zFlg9TU6nQXVnenIfLgedWWc01Woi2h1UvjLMgPQKyXwWdtOPE2gydJkbpHssviRb200brTTLneU');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Botaniq Payment Server çalışıyor! 🌿');
});

app.post('/create-payment-intent', async (req, res) => {
    try {
        const paymentIntent = await stripe.paymentIntents.create({
            amount: 4900, // 49 TL
            currency: 'try',
            payment_method_types: ['card'],
        });
        res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/confirm-payment', async (req, res) => {
    try {
        const { paymentIntentId } = req.body;
        const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
        if (paymentIntent.status === 'succeeded') {
            res.json({ success: true });
        } else {
            res.json({ success: false, status: paymentIntent.status });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server ${PORT} portunda çalışıyor`));
