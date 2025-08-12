<template>
  <div class="p-4">
    <canvas ref="barcodeCanvas"></canvas>
  </div>
</template>

<script>
import bwipjs from 'bwip-js';

export default {
  name: 'TwoDBarcode',
  mounted() {
    this.generateBarcode();
  },
  methods: {
    generateBarcode() {
      try {
        bwipjs.toCanvas(this.$refs.barcodeCanvas, {
          bcid: 'qrcode',        // Barcode type: 'qrcode', 'pdf417', 'datamatrix' ইত্যাদি
          text: 'https://azad-ecom.codeburstpro.com/', // যেটা encode করতে চাও
          scale: 4,              // স্কেল (গুণিতক)
          version: 5,            // QR code version (ঐচ্ছিক)
          includetext: true,    // টেক্সট দেখাবে কি না
          textxalign: 'center',  // টেক্সট অ্যালাইনমেন্ট
        });
      } catch (err) {
        console.error('Barcode generation error:', err);
      }
    },
  },
};
</script>
