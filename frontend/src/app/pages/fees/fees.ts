import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-fees',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './fees.html',
})
export class Fees {
  studentName = '';
  customAmount = 0;

  payFee(amount: number, className: string) {
    const options = {
      key: 'rzp_test_YourKeyHere',       // 🔑 Replace with your Razorpay Test Key
      amount: amount * 100,               // convert to paise
      currency: 'INR',
      name: 'Shree Saraswati Vidyamandir',
      description: `Fee Payment - ${className}`,
      image: 'assets/images/logo.jpeg',
      handler: (response: any) => {
        alert('✅ Payment Successful!\nPayment ID: ' + response.razorpay_payment_id);
      },
      theme: { color: '#1a237e' }
    };
    const rzp = new (window as any).Razorpay(options);
    rzp.open();
  }

  payCustom() {
    if (!this.customAmount || this.customAmount <= 0) {
      alert('Please enter a valid amount');
      return;
    }
    this.payFee(this.customAmount, this.studentName || 'Custom Payment');
  }
}
