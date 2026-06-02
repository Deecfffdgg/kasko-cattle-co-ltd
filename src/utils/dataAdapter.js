const CONTENTFUL_SPACE_ID = process.env.CONTENTFUL_SPACE_ID || 'leu95vti6smi';
const CONTENTFUL_ACCESS_TOKEN = process.env.CONTENTFUL_ACCESS_TOKEN || 'mf_Y0LVsTHnv_S_FswjEhSXyqGwP0NZ8Z6lrGGNTJ60';

// Helper for Netlify Image CDN URL generation
export function imageCdn(url, width, quality = 95) {
  if (!url) return '';
  let processedUrl = url;
  if (processedUrl.startsWith('//')) {
    processedUrl = `https:${processedUrl}`;
  }
  
  let cdnUrl = `/.netlify/images?url=${encodeURIComponent(processedUrl)}`;
  if (width) {
    cdnUrl += `&w=${width}`;
  }
  if (quality) {
    cdnUrl += `&q=${quality}`;
  }
  return cdnUrl;
}

// Fallback Mock Data matching the exact schema definition
const fallbackProfile = {
  heading: "Kasko Cattle Co. Ltd — Sustainable Excellence in Canadian Beef",
  descriptionHtml: `<p>Kasko Cattle Co. Ltd represents a legacy of premium cattle feeding, sustainable agricultural operations, and deep community commitment. Headquartered in Western Canada, the enterprise focuses on delivering top-tier beef products while leveraging modern, data-driven management practices. Through continuous operational innovation, strict environmental stewardship, and dedicated local engagement, Kasko Cattle Co. Ltd continues to set the benchmark for high-quality livestock production and agricultural leadership.</p>`,
  featureImageUrl: "https://images.ctfassets.net/leu95vti6smi/6uQi9I0lBVLt15SFjglHtd/3151f0738093eabbe9fda450842cd83b/Kasko-cattle_.jpg",
  galleryImages: [
    {
      id: "2OSMSPG5TcL7LTVKBX9pmY",
      title: "10M grant for Coaldale company to build first-of-its kind carbon...",
      url: "https://images.ctfassets.net/leu95vti6smi/2OSMSPG5TcL7LTVKBX9pmY/781dd6644ed844b844ac60a238db6bbc/Kasko-cattle_ltd.jpg"
    },
    {
      id: "4rpOEWqXm5THK9gEfnqiXd",
      title: "Community Voice Fund Sponsored by Allied Marketing Group My...",
      url: "https://images.ctfassets.net/leu95vti6smi/4rpOEWqXm5THK9gEfnqiXd/3407b615bafacf2aaed8285a6670a19c/Kasko-cattle_ltd.jpg"
    },
    {
      id: "hzzPRDTujWjpnt7HvXG7G",
      title: "Alberta agriculture sector looks to entice workers The Western...",
      url: "https://images.ctfassets.net/leu95vti6smi/hzzPRDTujWjpnt7HvXG7G/47cf10ec1460aca11b6f9c049bc15bf0/Kasko-cattle_ltd.jpg"
    },
    {
      id: "OLqS941XJ5NvNbXQ3lWKk",
      title: "Alberta government spending 28 million on six projects Calgary...",
      url: "https://images.ctfassets.net/leu95vti6smi/OLqS941XJ5NvNbXQ3lWKk/72759848c54c1f1c0d3a05be1637fc12/Kasko-cattle_ltd.jpg"
    },
    {
      id: "2o1TwOkvuxcV8qIYaVFx9d",
      title: "The business of beef in Canada - Country Guide",
      url: "https://images.ctfassets.net/leu95vti6smi/2o1TwOkvuxcV8qIYaVFx9d/87c600baf4f43ce3e631985aaac5c37b/Kasko-cattle_.jpg"
    },
    {
      id: "5kICLlJUlzbtwwbNu0o3gW",
      title: "Ryan Kasko",
      url: "https://images.ctfassets.net/leu95vti6smi/5kICLlJUlzbtwwbNu0o3gW/515240e0c1b7283c152cefcb0d1e4b15/Kasko-cattle_.jpg"
    },
    {
      id: "1A2ElieAKo2K5x7hz5z8QN",
      title: "Meet the team Ryan Kasko vice-chair of the board - Alberta...",
      url: "https://images.ctfassets.net/leu95vti6smi/1A2ElieAKo2K5x7hz5z8QN/7aa9e577ebe7205e4aaa9c731b8c0cae/Kasko-cattle_.jpg"
    },
    {
      id: "6uQi9I0lBVLt15SFjglHtd",
      title: "Kasko Cattle Company SouthwestMidwest Design Construction",
      url: "https://images.ctfassets.net/leu95vti6smi/6uQi9I0lBVLt15SFjglHtd/3151f0738093eabbe9fda450842cd83b/Kasko-cattle_.jpg"
    },
    {
      id: "2kcMnm8b4BzEtfntJQA83k",
      title: "Kasko family donates 250000 to new multi-use rec centre in...",
      url: "https://images.ctfassets.net/leu95vti6smi/2kcMnm8b4BzEtfntJQA83k/e8891508d0e023237a83e37281c9ecf3/Kasko-cattle_.jpg"
    }
  ]
};

export async function getCompanyProfile() {
  if (!CONTENTFUL_SPACE_ID || !CONTENTFUL_ACCESS_TOKEN) {
    console.log("No Contentful credentials found. Using fallback mock data.");
    return fallbackProfile;
  }

  try {
    // 1. Fetch entries from CMA
    const entriesRes = await fetch(`https://api.contentful.com/spaces/${CONTENTFUL_SPACE_ID}/environments/master/entries`, {
      headers: {
        Authorization: `Bearer ${CONTENTFUL_ACCESS_TOKEN}`
      }
    });

    if (!entriesRes.ok) {
      throw new Error(`Contentful entries request failed: ${entriesRes.statusText}`);
    }

    const entriesData = await entriesRes.json();
    const companyProfileEntry = entriesData.items.find(item => item.sys.contentType.sys.id === 'companyProfile');

    if (!companyProfileEntry) {
      throw new Error("No companyProfile content type found in Contentful entries.");
    }

    // 2. Fetch assets to resolve asset links
    const assetsRes = await fetch(`https://api.contentful.com/spaces/${CONTENTFUL_SPACE_ID}/environments/master/assets`, {
      headers: {
        Authorization: `Bearer ${CONTENTFUL_ACCESS_TOKEN}`
      }
    });

    let assetsMap = new Map();
    if (assetsRes.ok) {
      const assetsData = await assetsRes.json();
      for (const asset of assetsData.items) {
        if (asset.fields && asset.fields.file && asset.fields.file['en-US']) {
          const url = asset.fields.file['en-US'].url;
          const fullUrl = url.startsWith('//') ? `https:${url}` : url;
          assetsMap.set(asset.sys.id, {
            id: asset.sys.id,
            title: asset.fields.title ? asset.fields.title['en-US'] : '',
            url: fullUrl
          });
        }
      }
    }

    // Extract fields
    const fields = companyProfileEntry.fields;
    const heading = fields.heading ? fields.heading['en-US'] : fallbackProfile.heading;
    
    let descriptionHtml = '';
    if (fields.description && fields.description['en-US']) {
      descriptionHtml = renderRichText(fields.description['en-US']);
    } else {
      descriptionHtml = fallbackProfile.descriptionHtml;
    }

    let featureImageUrl = fallbackProfile.featureImageUrl;
    if (fields.featureImage && fields.featureImage['en-US']) {
      const fImgId = fields.featureImage['en-US'].sys.id;
      if (assetsMap.has(fImgId)) {
        featureImageUrl = assetsMap.get(fImgId).url;
      }
    }

    let galleryImages = [];
    if (fields.galleryImages && fields.galleryImages['en-US']) {
      const list = fields.galleryImages['en-US'];
      for (const item of list) {
        const assetId = item.sys.id;
        if (assetsMap.has(assetId)) {
          galleryImages.push(assetsMap.get(assetId));
        }
      }
    }

    if (galleryImages.length === 0) {
      galleryImages = fallbackProfile.galleryImages;
    }

    return {
      heading,
      descriptionHtml,
      featureImageUrl,
      galleryImages
    };
  } catch (error) {
    console.error("Error fetching Contentful data, falling back to mock:", error);
    return fallbackProfile;
  }
}

function renderRichText(node) {
  if (!node) return '';
  if (node.nodeType === 'text') {
    let text = node.value || '';
    if (node.marks) {
      for (const mark of node.marks) {
        if (mark.type === 'bold') text = `<strong>${text}</strong>`;
        if (mark.type === 'italic') text = `<em>${text}</em>`;
        if (mark.type === 'underline') text = `<u>${text}</u>`;
        if (mark.type === 'code') text = `<code>${text}</code>`;
      }
    }
    return text;
  }
  
  const contentHtml = (node.content || []).map(renderRichText).join('');
  
  switch (node.nodeType) {
    case 'paragraph':
      return `<p>${contentHtml}</p>`;
    case 'heading-1':
      return `<h1>${contentHtml}</h1>`;
    case 'heading-2':
      return `<h2>${contentHtml}</h2>`;
    case 'heading-3':
      return `<h3>${contentHtml}</h3>`;
    case 'heading-4':
      return `<h4>${contentHtml}</h4>`;
    case 'heading-5':
      return `<h5>${contentHtml}</h5>`;
    case 'heading-6':
      return `<h6>${contentHtml}</h6>`;
    case 'unordered-list':
      return `<ul>${contentHtml}</ul>`;
    case 'ordered-list':
      return `<ol>${contentHtml}</ol>`;
    case 'list-item':
      return `<li>${contentHtml}</li>`;
    case 'hr':
      return `<hr />`;
    case 'blockquote':
      return `<blockquote>${contentHtml}</blockquote>`;
    default:
      return contentHtml;
  }
}
