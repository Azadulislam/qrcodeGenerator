<template>
  <!-- Main Content -->
  <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Left Side - Forms -->
      <div class="space-y-8 col-span-2">
        <div class="text-xl font-semibold">Generate QR Code</div>
        <!-- QR Code Customization -->
        <div class="space-y-4">
          <div class="text-lg font-semibold">QR Code Customization</div>
          <div>
            <label class="block text-sm font-medium mb-2">Logo URL (Optional)</label>
            <InputText v-model="logoUrl" placeholder="https://example.com/logo.png" class="w-full" />
          </div>
          <div>
            <label class="block text-sm font-medium mb-2">Upload Logo (Optional)</label>
            <FileUpload
              :auto="false"
              accept="image/*"
              :maxFileSize="1000000"
              chooseLabel="Choose Image"
              uploadLabel="Upload"
              cancelLabel="Cancel"
              @select="onLogoSelect"
              class="w-full"
            />
            <div v-if="logoFile" class="p-3 bg-green-50 dark:bg-green-900 rounded-lg mt-2">
              <p class="text-sm text-green-800 dark:text-green-200">
                File selected: {{ logoFile.name }}
              </p>
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium mb-2">QR Code Label (Optional)</label>
            <InputText v-model="qrCodeLabel" placeholder="Scan for details" class="w-full" />
          </div>
        </div>
        <Tabs value="0">
          <TabList>
            <Tab value="0">URL</Tab>
            <Tab value="1">PDF</Tab>
            <Tab value="2">VCard</Tab>
            <Tab value="3">Text</Tab>
            <Tab value="4">Email</Tab>
            <Tab value="5">SMS</Tab>
            <Tab value="6">WIFI</Tab>
            <Tab value="7">Bitcoin</Tab>
            <Tab value="8">Twitter</Tab>
            <Tab value="9">Facebook</Tab>
            <Tab value="10">MP3</Tab>
            <Tab value="11">App Store</Tab>
            <Tab value="12">Image</Tab>
          </TabList>
          <TabPanels class="w-full">
            <!-- URL QR Code Tab -->
            <TabPanel value="0">
              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium mb-2">Website URL</label>
                  <InputText v-model="urlData" placeholder="https://example.com" class="w-full" />
                </div>
                <div class="flex justify-end">
                  <Button
                    label="Generate QR Code"
                    icon="pi pi-qrcode"
                    :disabled="!urlData.trim()"
                    @click="generateUrlQRCode"
                    class="w-full sm:w-auto"
                  >
                  </Button>
                </div>
              </div>
            </TabPanel>
            <!-- PDF QR Code Tab -->
            <TabPanel value="1">
              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium mb-2">Upload PDF File</label>
                  <FileUpload
                    :auto="false"
                    accept=".pdf"
                    :maxFileSize="10000000"
                    chooseLabel="Choose PDF"
                    uploadLabel="Upload"
                    cancelLabel="Cancel"
                    @select="onPdfSelect"
                    class="w-full"
                  />
                </div>
                <div v-if="pdfData.file" class="p-3 bg-green-50 dark:bg-green-900 rounded-lg">
                  <p class="text-sm text-green-800 dark:text-green-200">
                    File selected: {{ pdfData.file.name }}
                  </p>
                </div>
                <div class="flex justify-end">
                  <Button
                    label="Generate QR Code"
                    icon="pi pi-qrcode"
                    :disabled="!pdfData.file"
                    @click="generatePdfQRCode"
                    class="w-full sm:w-auto"
                  >
                  </Button>
                </div>
              </div>
            </TabPanel>

            <!-- vCard QR Code Tab -->
            <TabPanel value="2">
              <div class="space-y-4">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium mb-2">First Name</label>
                    <InputText v-model="vCardData.firstName" placeholder="John" class="w-full" />
                  </div>
                  <div>
                    <label class="block text-sm font-medium mb-2">Last Name</label>
                    <InputText v-model="vCardData.lastName" placeholder="Doe" class="w-full" />
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-medium mb-2">Phone</label>
                  <InputText
                    v-model="vCardData.phone"
                    placeholder="+1 234 567 8900"
                    class="w-full"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium mb-2">Email</label>
                  <InputText
                    v-model="vCardData.email"
                    placeholder="john.doe@example.com"
                    class="w-full"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium mb-2">Company</label>
                  <InputText
                    v-model="vCardData.company"
                    placeholder="Company Name"
                    class="w-full"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium mb-2">Address</label>
                  <InputText
                    v-model="vCardData.address"
                    placeholder="123 Main St, City, State"
                    class="w-full"
                  />
                </div>
                <div class="flex justify-end">
                  <Button
                    label="Generate QR Code"
                    icon="pi pi-qrcode"
                    :disabled="!hasVCardData"
                    @click="generateVCardQRCode"
                    class="w-full sm:w-auto"
                  >
                  </Button>
                </div>
              </div>
            </TabPanel>

            <!-- Text QR Code Tab -->
            <TabPanel value="3">
              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium mb-2">Enter Text</label>
                  <InputText v-model="textData" placeholder="https://example.com" class="w-full" />
                </div>
                <div class="flex justify-end">
                  <Button
                    label="Generate QR Code"
                    icon="pi pi-qrcode"
                    :disabled="!textData.trim()"
                    @click="generateTextQRCode"
                    class="w-full sm:w-auto"
                  >
                  </Button>
                </div>
              </div>
            </TabPanel>

            <!-- Email QR Code Tab -->
            <TabPanel value="4">
              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium mb-2">Email</label>
                  <InputText
                    v-model="emailData.email"
                    placeholder="example@gmail.com"
                    class="w-full"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium mb-2">Subject</label>
                  <InputText v-model="emailData.subject" placeholder="Subject" class="w-full" />
                </div>
                <div>
                  <label class="block text-sm font-medium mb-2">Body</label>
                  <Textarea
                    v-model="emailData.body"
                    rows="3"
                    placeholder="Email Body"
                    class="w-full"
                  ></Textarea>
                </div>
                <div class="flex justify-end">
                  <Button
                    label="Generate QR Code"
                    icon="pi pi-qrcode"
                    :disabled="
                      !emailData.email.trim() || !emailData.subject.trim() || !emailData.body.trim()
                    "
                    @click="generateEmailQRCode"
                    class="w-full sm:w-auto"
                  >
                  </Button>
                </div>
              </div>
            </TabPanel>
            <!-- SMS Tab -->
            <TabPanel value="5">
              <InputText v-model="smsData.phone" placeholder="Phone number" class="w-full mb-2" />
              <InputText v-model="smsData.message" placeholder="Message" class="w-full mb-4" />
              <Button
                label="Generate QR Code"
                icon="pi pi-qrcode"
                :disabled="!smsData.phone.trim()"
                @click="generateSmsQRCode"
                class="w-full sm:w-auto"
              />
            </TabPanel>

            <!-- WiFi Tab -->
            <TabPanel value="6">
              <InputText v-model="wifiData.ssid" placeholder="SSID" class="w-full mb-2" />
              <InputText v-model="wifiData.password" placeholder="Password" class="w-full mb-2" />
              <select v-model="wifiData.encryption" class="w-full mb-4 p-2 border rounded">
                <option>WPA</option>
                <option>WEP</option>
                <option>nopass</option>
              </select>
              <Button
                label="Generate QR Code"
                icon="pi pi-qrcode"
                :disabled="!wifiData.ssid.trim()"
                @click="generateWifiQRCode"
                class="w-full sm:w-auto"
              />
            </TabPanel>
            <!-- Bitcoin Tab -->
            <TabPanel value="7">
              <InputText
                v-model="bitcoinData.address"
                placeholder="Bitcoin Address"
                class="w-full mb-2"
              />
              <InputText
                v-model="bitcoinData.amount"
                placeholder="Amount (optional)"
                class="w-full mb-4"
              />
              <Button
                label="Generate QR Code"
                icon="pi pi-qrcode"
                :disabled="!bitcoinData.address.trim()"
                @click="generateBitcoinQRCode"
                class="w-full sm:w-auto"
              />
            </TabPanel>

            <!-- Twitter Tab -->
            <TabPanel value="8">
              <InputText v-model="twitterData" placeholder="Tweet text" class="w-full mb-4" />
              <Button
                label="Generate QR Code"
                icon="pi pi-qrcode"
                :disabled="!twitterData.trim()"
                @click="generateTwitterQRCode"
                class="w-full sm:w-auto"
              />
            </TabPanel>

            <!-- Facebook Tab -->
            <TabPanel value="9">
              <InputText v-model="facebookData" placeholder="Facebook URL" class="w-full mb-4" />
              <Button
                label="Generate QR Code"
                icon="pi pi-qrcode"
                :disabled="!facebookData.trim()"
                @click="generateFacebookQRCode"
                class="w-full sm:w-auto"
              />
            </TabPanel>

            <!-- MP3 Tab -->
            <TabPanel value="10">
              <InputText v-model="mp3Data" placeholder="MP3 URL" class="w-full mb-4" />
              <Button
                label="Generate QR Code"
                icon="pi pi-qrcode"
                :disabled="!mp3Data.trim()"
                @click="generateMp3QRCode"
                class="w-full sm:w-auto"
              />
            </TabPanel>

            <!-- App Store Tab -->
            <TabPanel value="11">
              <InputText v-model="appStoreData" placeholder="App Store URL" class="w-full mb-4" />
              <Button
                label="Generate QR Code"
                icon="pi pi-qrcode"
                :disabled="!appStoreData.trim()"
                @click="generateAppStoreQRCode"
                class="w-full sm:w-auto"
              />
            </TabPanel>

            <!-- Image Tab -->
            <TabPanel value="12">
              <InputText v-model="imageData" placeholder="Image URL" class="w-full mb-4" />
              <Button
                label="Generate QR Code"
                icon="pi pi-qrcode"
                :disabled="!imageData.trim()"
                @click="generateImageQRCode"
                class="w-full sm:w-auto"
              />
            </TabPanel>
          </TabPanels>
        </Tabs>
      </div>

      <!-- Right Side - QR Code Preview -->
      <div class="space-y-4 col-span-1">
        <div class="text-xl font-semibold">QR Code Preview</div>
        <div class="flex flex-col items-center space-y-6">
          <!-- QR Code Display -->
          <div
            ref="qrCodePreviewContainer"
            class="bg-white p-8 rounded-lg shadow-inner border-2 border-dashed border-gray-300 dark:border-gray-600"
          >
            <div class="flex justify-center" :class="qrGenerated ? '' : 'hidden'">
              <div ref="qrCodeContainer" class="mt-6 flex justify-center"></div>
            </div>
            <p
              v-if="qrGenerated"
              class="text-center mt-4 text-gray-900 dark:text-gray-300 text-3xl font-bold"
            >
              {{ qrCodeLabel }}
            </p>
            <div
              :class="qrGenerated ? 'hidden' : ''"
              class="flex flex-col items-center justify-center h-64 text-gray-400"
            >
              <i class="pi pi-qrcode text-6xl mb-4"></i>
              <p class="text-lg">Click "Generate QR Code" to create your QR code</p>
            </div>
          </div>

          <!-- Download Buttons -->
          <div v-if="qrCode" class="flex flex-col sm:flex-row gap-3 w-full">
            <Button label="Download PNG" icon="pi pi-download" class="flex-1" @click="downloadPNG">
            </Button>
            <Button
              label="Download SVG"
              icon="pi pi-download"
              severity="secondary"
              class="flex-1"
              @click="downloadSVG"
            >
            </Button>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import Textarea from 'primevue/textarea'
import QRCodeStyling from 'qr-code-styling'
import Tabs from 'primevue/tabs'
import TabList from 'primevue/tablist'
import Tab from 'primevue/tab'
import html2canvas from 'html2canvas'
// Dark mode state

// Form data for different QR code types
const urlData = ref('https://azad-ecom.codeburstpro.com/')
const pdfData = ref({ file: null })
const emailData = ref({ email: '', subject: '', body: '' })
const textData = ref('')
const smsData = ref({ phone: '', message: '' })
const wifiData = ref({ ssid: '', password: '', encryption: 'WPA' })
const bitcoinData = ref({ address: '', amount: '' })
const twitterData = ref('')
const facebookData = ref('')
const mp3Data = ref('')
const appStoreData = ref('')
const imageData = ref('')
const vCardData = ref({
  firstName: 'Azad',
  lastName: 'Kh',
  phone: '+8801601026191',
  email: 'azadkh@gmail.com',
  company: 'Company Name',
  address: '123 Main St, City, State',
})

// QR code customization options
const logoUrl = ref('')
const logoFile = ref(null) // Declare logoFile ref
const qrCodeLabel = ref('Scan for details')

// QR code data
const qrCodeContainer = ref(null)
const qrCodePreviewContainer = ref(null)
const qrCode = ref(null)
const qrGenerated = ref(false)
// Computed property to check if vCard has any data
const hasVCardData = computed(() => {
  return (
    vCardData.value.firstName ||
    vCardData.value.lastName ||
    vCardData.value.phone ||
    vCardData.value.email ||
    vCardData.value.company ||
    vCardData.value.address
  )
})
onMounted(() => {
  qrCode.value = new QRCodeStyling({
    width: 300,
    height: 300,
    data: '',
    image: logoUrl.value, // Optional logo
    dotsOptions: {
      color: '#000',
      type: 'rounded',
    },
    backgroundOptions: {
      color: '#ffffff',
    },
  })

  // Append QR code to the container
  qrCode.value.append(qrCodeContainer.value)
})
// Generate vCard format
const generateVCard = () => {
  const { firstName, lastName, phone, email, company, address } = vCardData.value

  if (!firstName && !lastName && !phone && !email) return ''

  let vcard = 'BEGIN:VCARD\nVERSION:3.0\n'

  if (firstName || lastName) {
    vcard += `FN:${firstName} ${lastName}\n`
    vcard += `N:${lastName};${firstName};;;\n`
  }

  if (phone) vcard += `TEL:${phone}\n`
  if (email) vcard += `EMAIL:${email}\n`
  if (company) vcard += `ORG:${company}\n`
  if (address) vcard += `ADR:;;${address};;;;\n`

  vcard += 'END:VCARD'
  return vcard
}

// Handle PDF file selection
const onPdfSelect = (event) => {
  const file = event.files[0]
  if (file) {
    pdfData.value.file = file
    qrGenerated.value = true
  }
}

// Handle logo file selection
const onLogoSelect = (event) => {
  const file = event.files[0]
  if (file) {
    logoFile.value = file
    const reader = new FileReader()
    reader.onload = (e) => {
      logoUrl.value = e.target.result // Set logoUrl to data URL
    }
    reader.readAsDataURL(file)
  } else {
    logoFile.value = null
    logoUrl.value = '' // Clear logoUrl if no file selected
  }
} 

// Generate QR code functions for each type

const generateUrlQRCode = () => {
  if (urlData.value.trim()) {
    qrCode.value.update({ data: urlData.value.trim(), image: logoUrl.value })
    qrGenerated.value = true
  }
}

const generatePdfQRCode = () => {
  if (pdfData.value.fileUrl) {
    qrCode.value.update({ data: pdfData.value.fileUrl, image: logoUrl.value })
    qrGenerated.value = true
  }
}

const generateVCardQRCode = () => {
  if (hasVCardData.value) {
    qrCode.value.update({ data: generateVCard(), image: logoUrl.value })
    qrGenerated.value = true
  }
}

const generateEmailQRCode = () => {
  if (emailData.value.email.trim()) {
    const data = `mailto:${emailData.value.email}?subject=${encodeURIComponent(emailData.value.subject)}&body=${encodeURIComponent(emailData.value.body)}`
    qrCode.value.update({ data, image: logoUrl.value })
    qrGenerated.value = true
  }
}

// Generate Text QR code
const generateTextQRCode = () => {
  if (textData.value.trim()) qrCode.value.update({ data: textData.value.trim(), image: logoUrl.value })
  qrGenerated.value = true
}

const generateSmsQRCode = () => {
  if (smsData.value.phone.trim()) {
    const data = `sms:${smsData.value.phone}?body=${encodeURIComponent(smsData.value.message)}`
    qrCode.value.update({ data, image: logoUrl.value })
    qrGenerated.value = true
  }
}

const generateWifiQRCode = () => {
  if (wifiData.value.ssid.trim()) {
    const data = `WIFI:T:${wifiData.value.encryption};S:${wifiData.value.ssid};P:${wifiData.value.password};;`
    qrCode.value.update({ data, image: logoUrl.value })
    qrGenerated.value = true
  }
}

const generateBitcoinQRCode = () => {
  if (bitcoinData.value.address.trim()) {
    const data = `bitcoin:${bitcoinData.value.address}${bitcoinData.value.amount ? `?amount=${bitcoinData.value.amount}` : ''}`
    qrCode.value.update({ data, image: logoUrl.value })
    qrGenerated.value = true
  }
}

const generateTwitterQRCode = () => {
  if (twitterData.value.trim()) {
    const data = `https://twitter.com/intent/tweet?text=${encodeURIComponent(twitterData.value)}`
    qrCode.value.update({ data, image: logoUrl.value })
    qrGenerated.value = true
  }
}

const generateFacebookQRCode = () => {
  if (facebookData.value.trim()) {
    const data = `https://facebook.com/sharer/sharer.php?u=${encodeURIComponent(facebookData.value)}`
    qrCode.value.update({ data, image: logoUrl.value })
    qrGenerated.value = true
  }
}
const generateMp3QRCode = () => {
  if (mp3Data.value.trim()) qrCode.value.update({ data: mp3Data.value.trim(), image: logoUrl.value })
  qrGenerated.value = true
}

const generateAppStoreQRCode = () => {
  if (appStoreData.value.trim()) qrCode.value.update({ data: appStoreData.value.trim(), image: logoUrl.value })
  qrGenerated.value = true
}

const generateImageQRCode = () => {
  if (imageData.value.trim()) qrCode.value.update({ data: imageData.value.trim(), image: logoUrl.value })
  qrGenerated.value = true
}

const downloadPNG = async () => {
  if (!qrGenerated.value || !qrCodePreviewContainer.value) return

  const canvas = await html2canvas(qrCodePreviewContainer.value)
  const link = document.createElement('a')
  link.download = 'my-qrcode.png'
  link.href = canvas.toDataURL('image/png')
  link.click()
}

const downloadSVG = async () => {
  if (!qrGenerated.value) return
  qrCode.value.download({ name: 'my-qrcode', extension: 'svg' })
}

watch(logoUrl, (newLogoUrl) => {
  if (qrCode.value) {
    qrCode.value.update({ image: newLogoUrl })
  }
})
</script>
