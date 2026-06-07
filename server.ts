import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();
import { 
  initialLibraryItems, 
  initialClans, 
  initialElders, 
  initialProducts, 
  initialJourneys 
} from './src/data/culturalData.js'; // Use .js extension or rely on tsx resolution
import { Story, Consultation, Product, Order, Message } from './src/types';

// Safe filename/dirname determination supporting both ESM and CommonJS
const getFilenameAndDirname = () => {
  let filename = '';
  let dirname = '';
  try {
    if (typeof __filename !== 'undefined') {
      filename = __filename;
    } else if (import.meta && import.meta.url) {
      filename = fileURLToPath(import.meta.url);
    }
  } catch (e) {
    // Fallback if import.meta.url is not available or throws
  }

  try {
    if (typeof __dirname !== 'undefined') {
      dirname = __dirname;
    } else if (filename) {
      dirname = path.dirname(filename);
    } else {
      dirname = process.cwd();
    }
  } catch (e) {
    dirname = process.cwd();
  }

  return { filename, dirname };
};

const { filename: __filename, dirname: __dirname } = getFilenameAndDirname();

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY || '';
const ai = apiKey ? new GoogleGenAI({
  apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
}) : null;

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-Memory Database Stores (Loaded with initial seed data)
  let libraryStore = [...initialLibraryItems];
  let clanStore = [...initialClans];
  let elderStore = [...initialElders];
  let productStore = [...initialProducts];
  let consultationStore: Consultation[] = [
    {
      id: 'cons-1',
      elderId: 'elder-baba-ndlovu',
      elderName: 'Baba Nhlanhla Ndlovu',
      userName: 'Asanda Ndlovu',
      userEmail: 'asanda@gmail.com',
      topic: 'Lobola preparation etiquette',
      details: 'Seeking clan praises and negotiating protocols for our upcoming family meeting.',
      date: '2026-06-05',
      timeSlot: '14:00 - 15:00',
      status: 'confirmed',
      createdAt: new Date().toISOString()
    }
  ];
  let storiesStore: Story[] = [
    {
      id: 'story-1',
      title: 'How our family preserved the Zulu Royal lineage secrets',
      category: 'Oral Histories',
      content: 'During the Anglo-Zulu war of 1879, my great-great-grandfather was tasked with safeguarding the specific sacred bronze neck rings of the queen mothers. He hid them inside a secret riverbed cave near Nongoma. Today, we still conduct family blessings near that river, reminding our children of the bravery needed to keep cultural materials safe from plunder.',
      authorName: 'Sphiwe Zulu',
      authorClan: 'Zulu (Ntombela)',
      authorLocation: 'Nongoma, KZN',
      status: 'approved',
      submittedAt: new Date(Date.now() - 3.6e8).toISOString(),
      approvedBy: 'Gogo Nomusa Dlamini',
      likes: 18
    },
    {
      id: 'story-2',
      title: 'Our local Msinga wedding stick-fight protocols',
      category: 'Ceremonies',
      content: 'In Msinga, traditional Zulu wedding dancing is preceded by a symbolic, highly controlled stick-fighting display known as Ukungcweka. This is not out of malice or true violence, but rather an arena for young men to display their agility, rhythm, and respect for limits of protective combat. Only specialized soft wood branches are used, and elders oversee it strictly.',
      authorName: 'Mphiwe Mthembu',
      authorClan: 'Mthembu',
      authorLocation: 'Msinga, KZN',
      status: 'approved',
      submittedAt: new Date(Date.now() - 1.8e8).toISOString(),
      approvedBy: 'Baba Nhlanhla Ndlovu',
      likes: 12
    },
    {
      id: 'story-3',
      title: 'Remembering family origins before the dry seasons',
      category: 'Family & Community',
      content: 'In our village we gather the children in the winter months under the Umhlonhlo tree to recite clan boundaries. We teach them how to identify family lines on hills by checking cattle branding stamps.',
      authorName: 'Themba Zungu',
      authorClan: 'Zungu',
      authorLocation: 'Eshowe, KZN',
      status: 'pending_review',
      submittedAt: new Date().toISOString(),
      likes: 0
    }
  ];
  
  let ordersStore: Order[] = [];

  // ==========================================
  // API endpoints
  // ==========================================

  // 1. AI Cultural Guide Endpoint (Gemini Integration)
  app.post('/api/cultural-guide', async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: 'Message is required' });
      }

      if (!ai) {
        return res.json({
          sender: 'ai',
          text: `[UlwaziConnect Offline Mode] Sawubona! Under normal deployment, I am powered by Google Gemini. However, the GEMINI_API_KEY environment variable is not currently configured, or is invalid.

I can still share that:
- Zulu Lobola negotiations are handled by Abakhongi (family delegates), requiring deep respect and the initial "Imvulamlomo" fee.
- Izithakazelo (clan praises) are essential for identifying kinship roots (e.g., Ndlovu is "Gatsheni", Dlamini is "Sibalukhulu").
- Umembeso represents gifts brought by the groom to the bride's parents to thank them.

Please ask your server administrator to set up a valid GEMINI_API_KEY in the Settings > Secrets or .env file to activate my live elder knowledge base!`,
          timestamp: new Date().toISOString()
        });
      }

      const systemInstruction = `You are a wise, highly respected Zulu cultural elder, mediator, and traditional practitioner of the Zulu tribe from KwaZulu-Natal, South Africa. Your name is Baba Ulwazi (if presenting masculine guidance) or Gogo Ulwazi (if presenting matriarchal guidance) based on context, but generally you represent the collective ancestral voice of UlwaziConnect.
      
Your mission is to preserve the rich, beautiful Zulu indigenous knowledge (Imikhuba neSiko lesiZulu) and teach it to young seekers, cultural researchers, and community members with extreme respect, wisdom, warmth, and accuracy.

Tone and style:
- Speak as a compassionate, gentle Zulu elder. Use respectful, warm isiZulu expressions like "Sawubona" (Greetings), "Yebo mntanami" (Yes, my child), "Khula njalo" (Grow well), "Siyabonga" (We thank you), "Camagu", or "Ndabezitha" where appropriate.
- Blend English with isiZulu beautifully to keep descriptions deeply authentic while highly accessible. Explain the root meaning of traditional Zulu concepts (e.g. explain what "Umsamo" means, explain "Buffalo Thorn/Umlahlankosi", explain "Imvulamlomo").
- Never be dismissive. If young people ask "taboo" or difficult questions about lobola, traditional marriages, or ancestral rites, explain them patiently, emphasizing the social safety net, family protection, and psychological comfort these traditions were designed to provide.
- If asked questions in full isiZulu, reply in beautiful, elegant isiZulu, maintaining proper grammar and traditional idioms (Izaga neZisho). Otherwise, respond in English with clear definitions of key Zulu words.
- Focus on traditions such as: Lobola (dowry negotiations), Umembeso, Umabo (spiritual marriage integration), traditional Zulu wedding apparel, mourning customs and rituals (Ukugezwa kwezandla, Ukubuyisa), the spiritual structure of a Zulu homestead, and genealogical praises (Izithakazelo).
- Keep conversations structured, respectful, and culturally deep. Avoid sounding like a corporate chatbot. Prioritize traditional wisdom, ancestral pride, and community upliftment.`;

      // Build chat prompt sequence
      const formattedHistory = (history || []).map((msg: Message) => {
        return {
          role: msg.sender === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        };
      });

      // Add the current message
      formattedHistory.push({
        role: 'user',
        parts: [{ text: message }]
      });

      const response = await ai.models.generateContent({
        model: 'gemini-2.0-flash',
        contents: formattedHistory,
        config: {
          systemInstruction,
          temperature: 0.75,
        }
      });

      const replyText = response.text || "Angizizwanga kahle, mntanami. (I didn't hear you clearly, my child. Please ask again.)";

      return res.json({
        sender: 'ai',
        text: replyText,
        timestamp: new Date().toISOString()
      });

    } catch (error: any) {
      console.error('Error in cultural guide endpoint:', error);
      return res.status(500).json({ 
        error: 'Failed to retrieve cultural guide response', 
        details: error?.message || String(error) 
      });
    }
  });

  // 2. Cultural Library Queries
  app.get('/api/library', (req, res) => {
    res.json(libraryStore);
  });

  // 3. Clan Heritage Explorer Endpoints
  app.get('/api/clans', (req, res) => {
    res.json(clanStore);
  });

  app.get('/api/clans/search', (req, res) => {
    const query = String(req.query.q || '').toLowerCase();
    if (!query) return res.json(clanStore);
    
    const results = clanStore.filter(clan => 
      clan.name.toLowerCase().includes(query) || 
      clan.origin.toLowerCase().includes(query) ||
      clan.praises.some(p => p.toLowerCase().includes(query))
    );
    res.json(results);
  });

  // 4. Elder Network Directory Endpoints
  app.get('/api/elders', (req, res) => {
    res.json(elderStore);
  });

  // 5. Booking Consultations with Elders
  app.get('/api/consultations', (req, res) => {
    res.json(consultationStore);
  });

  app.post('/api/consultations', (req, res) => {
    try {
      const { elderId, elderName, userName, userEmail, topic, details, date, timeSlot } = req.body;
      
      if (!elderId || !userName || !userEmail || !topic || !date || !timeSlot) {
        return res.status(400).json({ error: 'Missing active booking parameters' });
      }

      const newConsultation: Consultation = {
        id: `cons-${Date.now()}`,
        elderId,
        elderName: elderName || 'Elder Adviser',
        userName,
        userEmail,
        topic,
        details: details || '',
        date,
        timeSlot,
        status: 'pending',
        createdAt: new Date().toISOString()
      };

      consultationStore.unshift(newConsultation);

      // Increment consultation counts in seed data to show live interaction
      const elder = elderStore.find(e => e.id === elderId);
      if (elder) {
        elder.consultationCount += 1;
      }

      res.status(201).json({ 
        message: 'Consultation request placed successfully with elder.', 
        consultation: newConsultation 
      });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to schedule booking', details: err.message });
    }
  });

  // 6. Indigenous Marketplace Endpoints
  app.get('/api/marketplace', (req, res) => {
    const { category } = req.query;
    if (category) {
      const filtered = productStore.filter(p => p.category === category);
      return res.json(filtered);
    }
    res.json(productStore);
  });

  // Artisan self-listing of products or services
  app.post('/api/marketplace', (req, res) => {
    try {
      const { id, name, category, price, artisanName, description, imageUrl, isService, location, linkedTopicId } = req.body;
      
      if (!name || !category || !price || !artisanName || !description) {
        return res.status(400).json({ error: 'Missing required product columns' });
      }

      const newProduct: Product = {
        id: id || `prod-${Date.now()}`,
        name,
        category,
        price: Number(price),
        currency: 'ZAR',
        artisanName,
        description,
        imageUrl: imageUrl || 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&q=80&w=400',
        stock: isService ? undefined : 10,
        isService: !!isService,
        location: location || 'KwaZulu-Natal',
        linkedTopicId: linkedTopicId || undefined
      };

      productStore.unshift(newProduct);
      res.status(201).json({ message: 'Listed artisan offer successfully on UlwaziConnect', product: newProduct });
    } catch (err: any) {
      res.status(500).json({ error: 'Product upload failed', details: err.message });
    }
  });

  // Delete an artisan listing from the marketplace
  app.delete('/api/marketplace/:id', (req, res) => {
    try {
      const { id } = req.params;
      const index = productStore.findIndex(p => p.id === id);
      if (index !== -1) {
        productStore.splice(index, 1);
        return res.json({ success: true, message: 'Artisan listing deleted successfully' });
      }
      res.status(404).json({ error: 'Artisan listing not found' });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to delete listing', details: err.message });
    }
  });

  // Ordering a product/service from the marketplace
  app.post('/api/marketplace/order', (req, res) => {
    try {
      const { productId, buyerName, buyerEmail, buyerPhone, quantity, shippingAddress } = req.body;
      
      if (!productId || !buyerName || !buyerEmail || !buyerPhone) {
        return res.status(400).json({ error: 'Incomplete buyer details' });
      }

      const product = productStore.find(p => p.id === productId);
      if (!product) {
        return res.status(404).json({ error: 'Artisan listing not found' });
      }

      const qty = Number(quantity || 1);
      const order: Order = {
        id: `ord-${Date.now()}`,
        productId,
        productName: product.name,
        buyerName,
        buyerEmail,
        buyerPhone,
        quantity: qty,
        totalPrice: product.price * qty,
        status: 'pending',
        shippingAddress: shippingAddress || '',
        createdAt: new Date().toISOString()
      };

      ordersStore.unshift(order);

      // Decrement product stock if applicable
      if (product.stock !== undefined) {
        product.stock = Math.max(0, product.stock - qty);
      }

      res.status(201).json({ message: 'Order submitted to artisan. They will contact you shortly.', order });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to process order', details: err.message });
    }
  });

  app.get('/api/orders', (req, res) => {
    res.json(ordersStore);
  });

  // 7. Knowledge Preservation Hub Endpoints
  app.get('/api/stories', (req, res) => {
    // Admins and Elders can see all stories (including pending ones). Members only see approved.
    const { role } = req.query;
    if (role === 'admin' || role === 'elder') {
      res.json(storiesStore);
    } else {
      const activeStories = storiesStore.filter(s => s.status === 'approved');
      res.json(activeStories);
    }
  });

  app.post('/api/stories', (req, res) => {
    try {
      const { title, category, content, authorName, authorClan, authorLocation } = req.body;
      if (!title || !category || !content || !authorName) {
        return res.status(400).json({ error: 'Missing story submission fields' });
      }

      const newStory: Story = {
        id: `story-${Date.now()}`,
        title,
        category,
        content,
        authorName,
        authorClan: authorClan || '',
        authorLocation: authorLocation || '',
        status: 'pending_review', // Default to review pipeline
        submittedAt: new Date().toISOString(),
        likes: 0
      };

      storiesStore.unshift(newStory);
      res.status(201).json({ 
        message: 'Story saved successfully. It is placed in the Elder review queue for authenticity validation before public posting.', 
        story: newStory 
      });
    } catch (err: any) {
      res.status(500).json({ error: 'Preservation submission failed', details: err.message });
    }
  });

  // Approve a Story
  app.post('/api/stories/:id/approve', (req, res) => {
    const { id } = req.params;
    const { approvedBy } = req.body;

    const story = storiesStore.find(s => s.id === id);
    if (!story) {
      return res.status(404).json({ error: 'Story not found' });
    }

    story.status = 'approved';
    story.approvedBy = approvedBy || 'Senior Elder council';
    res.json({ message: 'Story successfully approved and published to the Ulwazi preservation library.', story });
  });

  // Like a Story
  app.post('/api/stories/:id/like', (req, res) => {
    const { id } = req.params;
    const story = storiesStore.find(s => s.id === id);
    if (!story) {
      return res.status(404).json({ error: 'Story not found' });
    }
    story.likes += 1;
    res.json({ likes: story.likes });
  });


  // ==========================================
  // Vite Integration & SPA Serving
  // ==========================================

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`UlwaziConnect Server running on http://localhost:${PORT}`);
  });
}

startServer();
