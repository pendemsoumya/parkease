import React, { useState } from "react";
import { useStripe, useElements, CardElement } from "@stripe/react-stripe-js";

const PaymentForm = ({ amount, onPaymentSuccess, onBack }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);
    setError("");

    // In real app, call your backend to create a PaymentIntent
    // For demo, we simulate a success
    setTimeout(() => {
      setLoading(false);
      onPaymentSuccess();
    }, 1500);

    // Example real flow (commented):
    /*
    const cardElement = elements.getElement(CardElement);

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card: cardElement,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    // Send paymentMethod.id + amount to your backend
    // backend creates PaymentIntent and confirms it
    // then call onPaymentSuccess()
    */
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="payment-form">
        <h4>💳 Enter Card Details</h4>

        <div className="card-element-wrapper">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: "16px",
                  color: "#424770",
                  "::placeholder": { color: "#aab7c4" },
                },
                invalid: { color: "#9e2146" },
              },
            }}
          />
        </div>

        {error && <div className="payment-error">{error}</div>}

        <div className="payment-actions">
          <button
            type="button"
            className="back-btn"
            onClick={onBack}
            disabled={loading}
          >
            ← Back
          </button>
          <button
            type="submit"
            className="confirm-payment-btn"
            disabled={!stripe || loading}
          >
            {loading ? "Processing..." : `Pay $${amount.toFixed(2)}`}
          </button>
        </div>
      </div>
    </form>
  );
};

export default PaymentForm;
