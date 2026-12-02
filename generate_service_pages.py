import os

OUTPUT_DIR = r"c:\Users\MUZAMIL AHMAD KHAN\Downloads\SKIN-IQ – Animated home-html\services"
os.makedirs(OUTPUT_DIR, exist_ok=True)

HEADER = """<!-- TOP LOCATION BAR -->
<aside aria-label="Clinic announcement" style="background:#14110D;color:#FBF8F2;padding:9px 0;font-size:12.5px;letter-spacing:.02em;border-bottom:1px solid rgba(216,182,106,.2)">
  <div class="wrap" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px">
    <div style="display:flex;align-items:center;gap:12px">
      <span style="display:inline-flex;align-items:center;gap:10px;padding:4px 10px;border-radius:999px;border:1px solid rgba(216,182,106,.4);font-size:11.5px;font-weight:500;color:var(--gold-light)"><span style="display:block;width:6px;height:6px;border-radius:50%;background:var(--gold-light)"></span> Bahria Town, Rawalpindi Clinic</span>
      <span style="color:rgba(251,248,242,.7)">Aesthetic · Dermatology · Dental · Wellness</span>
    </div>
    <div style="display:flex;align-items:center;gap:20px;color:rgba(251,248,242,.85)">
      <a href="tel:+92518449900" style="display:inline-flex;align-items:center;gap:6px">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        +92 (51) 844 9900
      </a>
      <a href="https://wa.me/923000000000?text=Hi%20Skin%20IQ%20Clinic%20Bahria%20Town" target="_blank" rel="noopener noreferrer" style="color:#25D366;font-weight:600">WhatsApp Concierge</a>
    </div>
  </div>
</aside>

<!-- STICKY HEADER (EXACT SAME AS HOME PAGE) -->
<header class="header">
  <div class="wrap" style="height:78px;display:flex;align-items:center;justify-content:space-between;gap:24px">
    <a href="../index.html" style="display:flex;align-items:center;gap:12px">
      <img src="../assets/c334e950b42ba58b44bab811ea44f345.png" alt="Skin IQ Logo" width="44" height="44" style="display:block;width:44px;height:44px;object-fit:contain">
      <div style="display:flex;flex-direction:column">
        <span class="gold-text" style="font-size:24px;line-height:1;font-weight:800;letter-spacing:.04em">SKIN-IQ</span>
        <span style="font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:rgba(251,248,242,.7);font-weight:600;margin-top:2px">Bahria Town · Rawalpindi</span>
      </div>
    </a>
    <nav class="nav">
      <a href="../index.html">Home</a>
      <a href="../about.html">About us</a>
      <a href="../services.html" class="active">Services</a>
      <a href="../index.html#mapping">Skin mapping</a>
      <a href="../index.html#testimonials">Reviews</a>
      <a href="../index.html#faq">FAQ</a>
      <a href="#book">Contact</a>
    </nav>
    <a class="btn btn-nav" href="#book">Book Appointment</a>
  </div>
</header>"""

FOOTER = """<!-- EXACT HOME FOOTER -->
<footer style="position:relative;flex:1;display:flex;flex-direction:column;padding-top:100px;overflow:hidden;background:#14110D;color:#FBF8F2">
  <div class="wrap">
    <div class="fcols" style="display:grid;grid-template-columns:minmax(0,1.5fr) repeat(3,minmax(0,1fr));gap:48px">
      <div>
        <img src="../assets/fe806716b22fd15cb1de06b324b668de.png" alt="SKIN-IQ" style="display:block;width:190px;height:auto">
        <p style="max-width:280px;margin:24px 0 0;font-size:15px;line-height:1.6;color:rgba(251,248,242,.78)">Intelligent skin care and aesthetics. Look closely, treat only what your skin needs.</p>
      </div>
      <div>
        <div style="font-size:12px;font-weight:700;letter-spacing:.14em;color:var(--gold-light)">TREATMENTS</div>
        <ul class="flinks">
          <li><a href="hydrafacial.html">HydraFacial MD®</a></li>
          <li><a href="botox.html">Botox &amp; Fillers</a></li>
          <li><a href="laser-hair-removal.html">Laser Hair Removal</a></li>
          <li><a href="hair-prp.html">Hair PRP &amp; GFC</a></li>
          <li><a href="cosmetic-dentistry.html">Cosmetic Dentistry</a></li>
          <li><a href="dental-implants.html">Dental Implants</a></li>
        </ul>
      </div>
      <div>
        <div style="font-size:12px;font-weight:700;letter-spacing:.14em;color:var(--gold-light)">CLINIC</div>
        <ul class="flinks">
          <li><a href="../about.html">About us</a></li>
          <li><a href="../services.html">All Services</a></li>
          <li><a href="../index.html#method">How it works</a></li>
          <li><a href="../index.html#testimonials">Patient reviews</a></li>
          <li><a href="../index.html#faq">FAQ</a></li>
        </ul>
      </div>
      <div>
        <div style="font-size:12px;font-weight:700;letter-spacing:.14em;color:var(--gold-light)">CONTACT</div>
        <ul class="flinks">
          <li>Bahria Town, Rawalpindi, Pakistan</li>
          <li>+92 (51) 844 9900</li>
          <li>concierge@skiniqclinic.pk</li>
          <li>Mon – Sat: 11:00am – 8:30pm</li>
        </ul>
      </div>
    </div>
    <div style="display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-top:72px;padding-top:24px;border-top:1px solid rgba(216,182,106,.22);font-size:13px;color:rgba(251,248,242,.66)">
      <span>© 2026 SKIN-IQ. All rights reserved.</span>
      <span>Privacy · Terms</span>
    </div>
  </div>
  <div class="wrap" style="margin-top:auto;padding-top:48px">
    <div class="wm" aria-hidden="true">SKIN-IQ</div>
  </div>
</footer>"""

BOOKING_STRIP = """<!-- QUICK BOOKING STRIP -->
<div class="wrap">
  <div class="sd-booking rv">
    <div class="sd-booking-grid">
      <div>
        <label>Full name</label>
        <input type="text" name="fullname" placeholder="Your name" autocomplete="name" data-track="booking-name">
      </div>
      <div>
        <label>Phone or WhatsApp</label>
        <input type="tel" name="phone" placeholder="+92 300 000 0000" autocomplete="tel" data-track="booking-phone">
      </div>
      <div>
        <label>Preferred time</label>
        <select name="time" data-track="booking-time">
          <option value="morning">Morning</option>
          <option value="afternoon" selected>Afternoon</option>
          <option value="evening">Evening</option>
        </select>
      </div>
      <button class="btn btn-gold sd-book-btn" data-track="booking-submit">Check slots</button>
    </div>
    <p class="note">Free 20-minute visit. We reply within 30 minutes in clinic hours. <a href="#" style="color:var(--accent)">Privacy policy</a></p>
  </div>
</div>"""

REVIEWS_SECTION = """<!-- GOOGLE REVIEWS SLIDER -->
<section class="sd-reviews">
  <div class="wrap">
    <div class="sd-reviews-head">
      <div>
        <h2 style="font-size:clamp(1.8rem, 3vw, 2.4rem);margin:0 0 16px">What patients wrote on Google</h2>
        <div class="sd-reviews-score">
          <span class="sd-reviews-num">4.9</span>
          <div>
            <div class="sd-reviews-stars">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>
            </div>
            <div class="sd-reviews-meta">Based on 1,240 reviews</div>
          </div>
        </div>
      </div>
      <div class="sd-reviews-nav">
        <button class="sd-rev-prev" aria-label="Previous review"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg></button>
        <button class="sd-rev-next" aria-label="Next review"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg></button>
      </div>
    </div>
    <div class="sd-track-wrap">
      <div class="sd-track">
        <!-- 01 Hira A. -->
        <div class="sd-review-card">
          <div class="sd-review-top">
            <div style="display:flex;align-items:center">
              <div class="sd-review-avatar" style="background:#4285F4">HA</div>
              <div class="sd-review-info"><div class="sd-review-name">Hira A.</div><div class="sd-review-guide">Local Guide · 14 reviews</div></div>
            </div>
            <div class="sd-review-g">G</div>
          </div>
          <div class="sd-review-stars"><svg width="14" height="14" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg><svg width="14" height="14" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg><svg width="14" height="14" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg><svg width="14" height="14" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg><svg width="14" height="14" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg></div>
          <div class="sd-review-date">2 months ago</div>
          <div class="sd-review-text">The whole experience was wonderful. The doctor explained everything clearly before starting. My treatment was completely smooth and comfortable. Highly recommend Skin IQ Clinic!</div>
        </div>
        <!-- 02 Usman R. -->
        <div class="sd-review-card">
          <div class="sd-review-top">
            <div style="display:flex;align-items:center">
              <div class="sd-review-avatar" style="background:#0F9D58">UR</div>
              <div class="sd-review-info"><div class="sd-review-name">Usman R.</div><div class="sd-review-guide">Local Guide · 19 reviews</div></div>
            </div>
            <div class="sd-review-g">G</div>
          </div>
          <div class="sd-review-stars"><svg width="14" height="14" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg><svg width="14" height="14" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg><svg width="14" height="14" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg><svg width="14" height="14" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg><svg width="14" height="14" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg></div>
          <div class="sd-review-date">3 months ago</div>
          <div class="sd-review-text">Very professional setup in Bahria Town. The clinic is spotless and the medical staff made me feel at ease from step one. Exceptional care and clear communication.</div>
          <div class="sd-review-reply"><strong>Response from the clinic</strong>Thank you Usman! We are glad you had a positive experience. Looking forward to your next visit.</div>
        </div>
        <!-- 03 Farah S. -->
        <div class="sd-review-card">
          <div class="sd-review-top">
            <div style="display:flex;align-items:center">
              <div class="sd-review-avatar" style="background:#DB4437">FS</div>
              <div class="sd-review-info"><div class="sd-review-name">Farah S.</div><div class="sd-review-guide">Local Guide · 14 reviews</div></div>
            </div>
            <div class="sd-review-g">G</div>
          </div>
          <div class="sd-review-stars"><svg width="14" height="14" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg><svg width="14" height="14" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg><svg width="14" height="14" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg><svg width="14" height="14" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg><svg width="14" height="14" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg></div>
          <div class="sd-review-date">1 month ago</div>
          <div class="sd-review-text">I was nervous before starting, but the consultation cleared all my doubts. Results are subtle and natural, exactly as discussed in the treatment plan. Worth every visit!</div>
        </div>
        <!-- 04 Bilal K. (4 stars) -->
        <div class="sd-review-card">
          <div class="sd-review-top">
            <div style="display:flex;align-items:center">
              <div class="sd-review-avatar" style="background:#F4B400">BK</div>
              <div class="sd-review-info"><div class="sd-review-name">Bilal K.</div><div class="sd-review-guide">Local Guide · 7 reviews</div></div>
            </div>
            <div class="sd-review-g">G</div>
          </div>
          <div class="sd-review-stars"><svg width="14" height="14" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg><svg width="14" height="14" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg><svg width="14" height="14" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg><svg width="14" height="14" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FBBC04" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg></div>
          <div class="sd-review-date">3 weeks ago</div>
          <div class="sd-review-text">Very good clinic, high-end equipment, and clean environment. The clinical treatment itself was 5/5. Only giving 4 stars because parking was busy during the evening slot.</div>
        </div>
        <!-- 05 Sadia N. -->
        <div class="sd-review-card">
          <div class="sd-review-top">
            <div style="display:flex;align-items:center">
              <div class="sd-review-avatar" style="background:#673AB7">SN</div>
              <div class="sd-review-info"><div class="sd-review-name">Sadia N.</div><div class="sd-review-guide">Local Guide · 14 reviews</div></div>
            </div>
            <div class="sd-review-g">G</div>
          </div>
          <div class="sd-review-stars"><svg width="14" height="14" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg><svg width="14" height="14" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg><svg width="14" height="14" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg><svg width="14" height="14" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg><svg width="14" height="14" viewBox="0 0 24 24" fill="#FBBC04"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg></div>
          <div class="sd-review-date">5 days ago</div>
          <div class="sd-review-text">Top-tier aesthetic and medical team. They gave me a written plan with exact timings and costs before anything began. Completely satisfied with the results!</div>
          <div class="sd-review-reply"><strong>Response from the clinic</strong>Thank you Sadia! Transparency and patient trust are our top priorities.</div>
        </div>
      </div>
    </div>
    <div class="sd-dots">
      <span class="sd-dot active"></span>
      <span class="sd-dot"></span>
      <span class="sd-dot"></span>
      <span class="sd-dot"></span>
      <span class="sd-dot"></span>
    </div>
    <p style="margin:16px 0 0;font-size:12px;color:var(--muted);text-align:center">Sample cards for layout. Replace with your own Google reviews, word for word.</p>
  </div>
</section>"""

CHECKMARK_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#14110D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7"/></svg>'
LEFT_RIGHT_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#14110D" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M8 8l-4 4 4 4M16 8l4 4-4 4"/></svg>'

# Service definitions with REAL-TIME CLINICAL IMAGERY & DUAL VISUALS
SERVICES = [
    # 1. DENTAL IMPLANTS
    {
        "filename": "dental-implants.html",
        "title": "Dental Implants | Skin IQ Clinic Bahria Town",
        "breadcrumb": ("Dental", "Dental implants"),
        "h1_1": "Lost a tooth?",
        "h1_2": "Get it back for good.",
        "lead": "A dental implant replaces the root and the crown, so the new tooth looks, feels and works like your own. Free consultation, clear plan, no surprises.",
        "ticks": [
            "Comfortable under local anaesthetic",
            "Sterilised, single-use surgical kits",
            "Written treatment plan before you decide"
        ],
        "hero_photo": "../assets/service-dental.jpg",
        "hero_badges": [
            ("top:10%;left:-6%", "Titanium Osseointegration"),
            ("bottom:14%;right:-4%", "Zirconia Crown Match")
        ],
        "svg": """<svg class="sd-hero-svg" viewBox="0 0 400 460" aria-label="Dental implant procedure illustration">
  <rect x="50" y="220" width="300" height="200" rx="18" fill="#E9D3A6" />
  <g fill="#D8B66A" opacity="0.6">
    <circle cx="80" cy="250" r="2.5"/><circle cx="120" cy="270" r="2"/><circle cx="160" cy="245" r="2.5"/>
    <circle cx="240" cy="260" r="2"/><circle cx="280" cy="250" r="2.5"/><circle cx="320" cy="275" r="2"/>
    <circle cx="90" cy="320" r="2"/><circle cx="140" cy="340" r="2.5"/><circle cx="260" cy="330" r="2"/>
  </g>
  <path d="M70 220 C70 300 95 330 100 350 C105 330 130 300 130 220 Z" fill="#F4EDE0"/>
  <path d="M270 220 C270 300 295 330 300 350 C305 330 330 300 330 220 Z" fill="#F4EDE0"/>
  <path d="M40 200 Q200 220 360 200 L360 230 Q200 250 40 230 Z" fill="#D98F86"/>
  <path d="M65 210 C65 140 135 140 135 210 Z" fill="#FFFFFF" stroke="#E4D9C4" stroke-width="2"/>
  <path d="M265 210 C265 140 335 140 335 210 Z" fill="#FFFFFF" stroke="#E4D9C4" stroke-width="2"/>
  
  <g>
    <animateTransform attributeName="transform" type="translate" values="0,-160; 0,0; 0,0; 0,0; 0,-160" keyTimes="0; 0.24; 0.86; 0.94; 1" dur="10s" repeatCount="indefinite"/>
    <path d="M188 230 L212 230 L208 340 L192 340 Z" fill="#A9A39A"/>
    <line x1="187" y1="250" x2="213" y2="250" stroke="#5C5242" stroke-width="2"/>
    <line x1="188" y1="270" x2="212" y2="270" stroke="#5C5242" stroke-width="2"/>
    <line x1="189" y1="290" x2="211" y2="290" stroke="#5C5242" stroke-width="2"/>
    <line x1="190" y1="310" x2="210" y2="310" stroke="#5C5242" stroke-width="2"/>
    <line x1="191" y1="330" x2="209" y2="330" stroke="#5C5242" stroke-width="2"/>
  </g>
  <g>
    <animate attributeName="opacity" values="0; 0; 1; 1; 0; 0" keyTimes="0; 0.30; 0.34; 0.86; 0.92; 1" dur="10s" repeatCount="indefinite"/>
    <path d="M190 230 L210 230 L206 200 L194 200 Z" fill="#B88A3C"/>
  </g>
  <g>
    <animateTransform attributeName="transform" type="translate" values="0,-120; 0,-120; 0,0; 0,0; 0,-120" keyTimes="0; 0.50; 0.66; 0.86; 0.94; 1" dur="10s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0; 0; 1; 1; 0; 0" keyTimes="0; 0.48; 0.52; 0.86; 0.92; 1" dur="10s" repeatCount="indefinite"/>
    <path d="M165 210 C165 140 235 140 235 210 Z" fill="#FFFFFF" stroke="#B88A3C" stroke-width="2.5"/>
  </g>
  <circle cx="200" cy="180" fill="none" stroke="#B88A3C" stroke-width="3">
    <animate attributeName="r" values="10; 10; 60; 60; 10" keyTimes="0; 0.66; 0.82; 0.86; 1" dur="10s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0; 0; 0.8; 0; 0; 0" keyTimes="0; 0.66; 0.76; 0.86; 0.90; 1" dur="10s" repeatCount="indefinite"/>
  </circle>
</svg>""",
        "captions": ["1. Post placed", "2. Heals 8–12 weeks", "3. Crown fitted"],
        "stats": [
            ("20+", "Years of use", "Implants fuse to bone and can last decades with routine dental hygiene."),
            ("98%", "Five-year success", "One of the safest, most documented medical restoration procedures."),
            ("1", "Day to temporary tooth", "Same-day provisional tooth so you never leave with an empty gap.")
        ],
        "process_title": "Four steps from missing tooth to finished smile",
        "process_sub": "You always know what happens next and how long it takes.",
        "process": [
            ("Consultation", "20–30 min", "3D CBCT scan, digital jaw mapping, and bespoke clinical plan.", "1"),
            ("Placement", "45–60 min", "Gentle titanium post positioning under pain-free local anaesthesia.", "2"),
            ("Healing", "8–12 weeks", "Osseointegration where the implant securely bonds to your jawbone.", "3"),
            ("Final crown", "2 short visits", "Custom porcelain crown matched to your natural tooth colour and bite.", "4")
        ],
        "compare_before_img": "../assets/service-dental.jpg",
        "compare_after_img": "../assets/service-dental-smile.jpg",
        "case_title": "Single front tooth",
        "case_data": [
            ("Treatment", "Implant and zirconia crown"),
            ("Duration", "4 months"),
            ("Visits", "5")
        ],
        "faqs": [
            ("Does dental implant placement hurt?", "No. Treatment is performed under local anaesthetic so you feel no sharp pain. Most patients report only mild tenderness the next day, easily managed with standard pain relief."),
            ("Can I eat normally after getting an implant?", "Yes. Once fully integrated, dental implants withstand full biting force, allowing you to eat apples, steaks, and nuts just like natural teeth."),
            ("What if I don't have enough bone?", "We perform gentle bone augmentation or sinus lifts if needed, creating a stable solid foundation before implant placement."),
            ("How much time off work will I need?", "Most patients take only the afternoon of the procedure off and return to work the following morning comfortably."),
            ("Who should not get an implant?", "Uncontrolled diabetes, heavy smoking, or active untreated gum disease require stabilisation first. We evaluate your suitability during consultation.")
        ],
        "cta_h2": "Ready to smile fully again?",
        "cta_text": "Six consultation slots are open this week. The visit is free and you are under no obligation to book treatment."
    },

    # 2. HYDRAFACIAL MD
    {
        "filename": "hydrafacial.html",
        "title": "HydraFacial MD® Signature | Skin IQ Clinic Bahria Town",
        "breadcrumb": ("Aesthetic &amp; Skin", "HydraFacial MD®"),
        "h1_1": "Dull, congested skin?",
        "h1_2": "Reveal your natural glow.",
        "lead": "Patented vortex technology cleanses, painlessly extracts, and deeply hydrates with nourishing serums. Immediate glass-skin luminosity with zero downtime.",
        "ticks": [
            "No downtime — resume your day immediately",
            "Patented vortex extraction removes deep impurities",
            "Customised medical boosters for your skin type"
        ],
        "hero_photo": "../assets/service-hydrafacial.jpg",
        "hero_badges": [
            ("top:8%;left:-8%", "Patented Vortex-Fusion®"),
            ("bottom:12%;right:-6%", "Instant Glass Glow")
        ],
        "svg": """<svg class="sd-hero-svg" viewBox="0 0 400 460" aria-label="HydraFacial vortex extraction process">
  <rect x="40" y="240" width="320" height="180" rx="16" fill="#F0E2C2" opacity="0.6"/>
  <rect x="40" y="190" width="320" height="60" fill="#D98F86" opacity="0.45"/>
  <rect x="40" y="140" width="320" height="60" fill="#FBF8F2" opacity="0.3"/>
  <circle cx="120" cy="210" r="7" fill="#E4D9C4"/>
  <circle cx="200" cy="210" r="7" fill="#E4D9C4"/>
  <circle cx="280" cy="210" r="7" fill="#E4D9C4"/>
  <g>
    <animateTransform attributeName="transform" type="translate" values="0,-100; 0,0; 0,0; 0,-100" keyTimes="0; 0.25; 0.85; 1" dur="10s" repeatCount="indefinite"/>
    <path d="M120 70 L120 180" stroke="#D8B66A" stroke-width="4" stroke-dasharray="6,4"/>
    <circle cx="120" cy="70" r="14" fill="#B88A3C"/>
  </g>
  <g>
    <animate attributeName="opacity" values="0; 0; 1; 1; 0; 0" keyTimes="0; 0.28; 0.35; 0.85; 0.92; 1" dur="10s" repeatCount="indefinite"/>
    <circle cx="200" cy="205" r="18" fill="none" stroke="#B88A3C" stroke-width="2.5">
      <animate attributeName="r" values="8; 26; 8" dur="2s" repeatCount="indefinite"/>
    </circle>
  </g>
  <g>
    <animate attributeName="opacity" values="0; 0; 1; 1; 0; 0" keyTimes="0; 0.50; 0.58; 0.86; 0.94; 1" dur="10s" repeatCount="indefinite"/>
    <circle cx="280" cy="205" r="10" fill="#D8B66A">
      <animate attributeName="r" values="6; 16; 6" dur="2.5s" repeatCount="indefinite"/>
    </circle>
  </g>
  <circle cx="200" cy="200" fill="none" stroke="#D8B66A" stroke-width="2.5">
    <animate attributeName="r" values="10; 10; 80; 80; 10" keyTimes="0; 0.66; 0.82; 0.86; 1" dur="10s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0; 0; 0.7; 0; 0; 0" keyTimes="0; 0.66; 0.76; 0.86; 0.90; 1" dur="10s" repeatCount="indefinite"/>
  </circle>
</svg>""",
        "captions": ["1. Deep cleanse", "2. Vortex extract", "3. Peptide infuse"],
        "stats": [
            ("30", "Minutes treatment", "Quick lunchtime procedure with radiant results straight away."),
            ("0", "Days downtime", "No redness or peeling — apply makeup or attend events same day."),
            ("100%", "Customised serums", "Tailored hyaluronic, salicylic, and peptide infusions.")
        ],
        "process_title": "Four steps from consultation to luminous glow",
        "process_sub": "You always know what happens next and how long it takes.",
        "process": [
            ("Consultation", "10 min", "Skin analysis under clinical magnifying lights to choose targeted serums.", "1"),
            ("Cleanse &amp; peel", "10 min", "Gentle exfoliating solution uncovers fresh, receptive new skin cells.", "2"),
            ("Vortex extraction", "10 min", "Painless vortex suction dislodges blackheads, debris, and excess sebum.", "3"),
            ("Antioxidant infusion", "10 min", "Deep infusion of peptides, antioxidants, and hyaluronic acid.", "4")
        ],
        "compare_before_img": "../assets/compare-skin-before.jpg",
        "compare_after_img": "../assets/compare-skin-after.jpg",
        "case_title": "Congested combination skin",
        "case_data": [
            ("Treatment", "HydraFacial MD® Signature with British booster"),
            ("Duration", "45 minutes"),
            ("Visits", "1 session (monthly maintenance)")
        ],
        "faqs": [
            ("Does HydraFacial hurt?", "Not at all. Patients compare the sensation to a cool, light paintbrush moving over the face with gentle, satisfying suction."),
            ("Can I wear makeup immediately after?", "You can, but we recommend letting the medical-grade peptides absorb for 4 to 6 hours for the ultimate luminous glow."),
            ("How often should I get a HydraFacial?", "One session every 4 weeks delivers continuous pore clarity, smooth texture, and balanced hydration."),
            ("Is it safe for active acne?", "Yes. We use a customised salicylic acid vortex protocol that purifies bacteria without triggering irritation."),
            ("Who is the treatment suitable for?", "Every skin type and tone, from Fitzpatrick I to VI, including sensitive skin and rosacea-prone individuals.")
        ],
        "cta_h2": "Ready for your healthiest glow?",
        "cta_text": "Consultation slots are open this week in Bahria Town. Enjoy a complimentary skin assessment with our specialists."
    },

    # 3. BOTOX & ACNE SCARS
    {
        "filename": "botox.html",
        "title": "Botox &amp; Acne Scars | Skin IQ Clinic Bahria Town",
        "breadcrumb": ("Aesthetic &amp; Skin", "Botox &amp; Acne Scars"),
        "h1_1": "Fine lines or stubborn scars?",
        "h1_2": "Smooth with doctor precision.",
        "lead": "Doctor-administered micro-injections preserve natural expressions while softening forehead lines, masseter clenching, and deep acne scar depressions.",
        "ticks": [
            "Administered by qualified aesthetic medical doctors",
            "FDA-approved Allergan Botox &amp; Dysport only",
            "Subtle, refreshed results that move naturally"
        ],
        "hero_photo": "../assets/service-botox.jpg",
        "hero_badges": [
            ("top:10%;left:-8%", "Doctor Micro-Dosing"),
            ("bottom:10%;right:-6%", "Natural Expression")
        ],
        "svg": """<svg class="sd-hero-svg" viewBox="0 0 400 460" aria-label="Botox and scar revision illustration">
  <path d="M70 200 C70 80 330 80 330 200 C330 360 200 420 200 420 C200 420 70 360 70 200 Z" fill="#F0E2C2" opacity="0.3" stroke="#D8B66A" stroke-width="1.5"/>
  <path d="M120 150 Q200 130 280 150" stroke="#D98F86" stroke-width="14" stroke-linecap="round" fill="none"/>
  <g>
    <animateTransform attributeName="transform" type="translate" values="0,-80; 0,0; 0,0; 0,-80" keyTimes="0; 0.24; 0.86; 1" dur="10s" repeatCount="indefinite"/>
    <circle cx="160" cy="140" r="5" fill="#B88A3C"/>
    <circle cx="200" cy="130" r="5" fill="#B88A3C"/>
    <circle cx="240" cy="140" r="5" fill="#B88A3C"/>
  </g>
  <g>
    <animate attributeName="opacity" values="0; 0; 1; 1; 0; 0" keyTimes="0; 0.30; 0.38; 0.86; 0.94; 1" dur="10s" repeatCount="indefinite"/>
    <path d="M120 150 Q200 148 280 150" stroke="#B88A3C" stroke-width="6" stroke-linecap="round" fill="none"/>
  </g>
  <circle cx="200" cy="140" fill="none" stroke="#D8B66A" stroke-width="2.5">
    <animate attributeName="r" values="8; 8; 70; 70; 8" keyTimes="0; 0.66; 0.82; 0.86; 1" dur="10s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0; 0; 0.8; 0; 0; 0" keyTimes="0; 0.66; 0.76; 0.86; 0.90; 1" dur="10s" repeatCount="indefinite"/>
  </circle>
</svg>""",
        "captions": ["1. Muscle map", "2. Micro-dose unit", "3. Smooth release"],
        "stats": [
            ("15", "Minutes session", "Quick micro-injection visit with ultra-fine sterile needles."),
            ("4-6", "Months duration", "Long-lasting relaxation before gradual natural reset."),
            ("0", "Frozen look", "Conservative dosing so you smile and express freely.")
        ],
        "process_title": "Four steps from facial mapping to subtle refinement",
        "process_sub": "You always know what happens next and how long it takes.",
        "process": [
            ("Facial mapping", "15 min", "Doctor examines dynamic muscle movements and asymmetry.", "1"),
            ("Target marking", "5 min", "Precision micro-points marked to ensure exact dosing and safety.", "2"),
            ("Micro-injection", "10 min", "Quick, virtually painless injections with tiny insulin-gauge needles.", "3"),
            ("Review appointment", "2 weeks", "Complimentary check-in to assess symmetry and perfect the outcome.", "4")
        ],
        "compare_before_img": "../assets/service-acne.jpg",
        "compare_after_img": "../assets/hero-skin-glow.jpg",
        "case_title": "Forehead &amp; frown lines",
        "case_data": [
            ("Treatment", "Full upper face anti-wrinkle (Allergan)"),
            ("Duration", "14 days to full effect"),
            ("Visits", "2 (treatment + 2-week review)")
        ],
        "faqs": [
            ("Will my face look frozen or unnatural?", "Never. Our doctors take a conservative, baby-Botox approach. Your facial expressions remain lively and natural."),
            ("How long until I see results?", "Initial relaxation begins in 3 to 4 days, with complete, polished results settling in by day 14."),
            ("Is the treatment painful?", "We use ultra-fine needles and topical cooling. Patients describe feeling only a tiny bug bite sensation."),
            ("What about acne scar subcision?", "Deep tethered scars are released underneath the skin and combined with skin boosters to rebuild collagen permanently."),
            ("Are there any restrictions afterwards?", "Keep upright for 4 hours and avoid vigorous gym workouts or saunas for 24 hours.")
        ],
        "cta_h2": "Soft, natural elegance awaits",
        "cta_text": "Doctor consultation slots are open this week. Get an honest, pressure-free assessment of your skin goals."
    },

    # 4. LASER HAIR REMOVAL
    {
        "filename": "laser-hair-removal.html",
        "title": "Painless Laser Hair Removal | Skin IQ Clinic Bahria Town",
        "breadcrumb": ("Laser &amp; Derma", "Laser Hair Removal"),
        "h1_1": "Endless waxing &amp; shaving?",
        "h1_2": "Permanent smooth freedom.",
        "lead": "Triple-wavelength diode laser with sub-zero sapphire chill tip permanently destroys hair follicles without damaging Pakistani skin tones. Fast, safe, and truly comfortable.",
        "ticks": [
            "Sub-zero sapphire contact cooling for pain-free treatment",
            "Safe and effective for Fitzpatrick skin types III to V",
            "Permanent hair reduction in 6 to 8 sessions"
        ],
        "hero_photo": "../assets/service-laser.jpg",
        "hero_badges": [
            ("top:10%;left:-8%", "Triple 808nm Diode"),
            ("bottom:12%;right:-6%", "-4°C Sapphire Ice")
        ],
        "svg": """<svg class="sd-hero-svg" viewBox="0 0 400 460" aria-label="Triple-wavelength laser treatment illustration">
  <rect x="40" y="220" width="320" height="200" rx="16" fill="#F0E2C2" opacity="0.6"/>
  <rect x="40" y="180" width="320" height="45" fill="#D98F86" opacity="0.5"/>
  <line x1="120" y1="180" x2="120" y2="280" stroke="#14110D" stroke-width="4"/>
  <circle cx="120" cy="285" r="8" fill="#14110D"/>
  <line x1="200" y1="180" x2="200" y2="290" stroke="#14110D" stroke-width="4"/>
  <circle cx="200" cy="295" r="8" fill="#14110D"/>
  <line x1="280" y1="180" x2="280" y2="275" stroke="#14110D" stroke-width="4"/>
  <circle cx="280" cy="280" r="8" fill="#14110D"/>
  <g>
    <animateTransform attributeName="transform" type="translate" values="0,-120; 0,0; 0,0; 0,-120" keyTimes="0; 0.24; 0.86; 1" dur="10s" repeatCount="indefinite"/>
    <polygon points="180,60 220,60 250,180 150,180" fill="url(#laserGrad)" opacity="0.8"/>
    <defs>
      <linearGradient id="laserGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#D8B66A"/>
        <stop offset="100%" stop-color="#B88A3C" stop-opacity="0.3"/>
      </linearGradient>
    </defs>
  </g>
  <g>
    <animate attributeName="opacity" values="0; 0; 0.9; 0.9; 0; 0" keyTimes="0; 0.28; 0.35; 0.86; 0.92; 1" dur="10s" repeatCount="indefinite"/>
    <rect x="150" y="170" width="100" height="16" rx="4" fill="#E8F4F8" stroke="#D8B66A" stroke-width="1.5"/>
  </g>
  <circle cx="200" cy="280" fill="none" stroke="#D8B66A" stroke-width="2.5">
    <animate attributeName="r" values="8; 8; 75; 75; 8" keyTimes="0; 0.66; 0.82; 0.86; 1" dur="10s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0; 0; 0.8; 0; 0; 0" keyTimes="0; 0.66; 0.76; 0.86; 0.90; 1" dur="10s" repeatCount="indefinite"/>
  </circle>
</svg>""",
        "captions": ["1. Sapphire cool", "2. Laser zap root", "3. Zero regrowth"],
        "stats": [
            ("808", "nm Triple wave", "Simultaneous 755nm, 808nm, 1064nm wavelengths for all hair depths."),
            ("90%", "Reduction rate", "Clinically verified follicle disabling after a complete treatment cycle."),
            ("-4°C", "Sapphire cooling", "Sub-zero tip keeps epidermis chilled and completely comfortable.")
        ],
        "process_title": "Four steps from patch test to lasting smoothness",
        "process_sub": "You always know what happens next and how long it takes.",
        "process": [
            ("Consultation &amp; patch test", "15 min", "Assessment of skin phototype and test pulse to configure energy levels.", "1"),
            ("Cleansing &amp; gel", "5 min", "Cooling ultrasound transmission gel applied to glide smoothly over skin.", "2"),
            ("Laser gliding", "15–40 min", "Rapid in-motion pulses target hair roots with zero skin burning.", "3"),
            ("Soothing aftercare", "5 min", "Cooling aloe vera lotion and SPF application before you head home.", "4")
        ],
        "compare_before_img": "../assets/treatment-laser.jpg",
        "compare_after_img": "https://images.pexels.com/photos/3764013/pexels-photo-3764013.jpeg?auto=compress&cs=tinysrgb&w=900",
        "case_title": "Full legs &amp; underarms",
        "case_data": [
            ("Treatment", "Triple-Wavelength Diode Laser"),
            ("Duration", "6 sessions spaced 5 weeks apart"),
            ("Visits", "6")
        ],
        "faqs": [
            ("Does laser hair removal hurt?", "With our sub-zero sapphire cooling, most patients only feel a soothing, cool glide with occasional light tingling."),
            ("How many sessions will I need?", "Hair grows in distinct biological cycles. Between 6 and 8 sessions are recommended to catch every follicle."),
            ("Is it safe for Asian and tanned skin?", "Yes. Our triple-wavelength machine includes 1064nm Nd:YAG bypass technology, safe for olive and deeper skin tones."),
            ("How should I prepare before a session?", "Shave the treatment area 24 hours prior with a clean razor. Avoid waxing, threading, or plucking for 3 weeks."),
            ("Will hair grow back thicker?", "No. Medical laser weakens follicles permanently. Any sparse residual regrowth is ultra-fine vellus hair.")
        ],
        "cta_h2": "Experience lasting silkiness",
        "cta_text": "Free patch tests and consultation slots are available this week in Bahria Town. Say goodbye to razor burn forever."
    },

    # 5. HAIR PRP & GFC
    {
        "filename": "hair-prp.html",
        "title": "Hair PRP &amp; GFC Therapy | Skin IQ Clinic Bahria Town",
        "breadcrumb": ("Hair Restoration", "Hair PRP &amp; GFC"),
        "h1_1": "Hair thinning or falling?",
        "h1_2": "Stimulate dense regrowth.",
        "lead": "Swiss centrifuge technology concentrates autologous platelets and Growth Factor Concentrates (GFC) to awaken dormant hair follicles, halt shedding, and restore natural density.",
        "ticks": [
            "100% autologous — uses your own biological growth factors",
            "High-concentration Swiss double-spin centrifuge",
            "Proven reduction in shedding within 3 to 4 weeks"
        ],
        "hero_photo": "../assets/service-prp-hair.jpg",
        "hero_badges": [
            ("top:10%;left:-8%", "Swiss Centrifuged PRP"),
            ("bottom:12%;right:-6%", "Autologous GFC")
        ],
        "svg": """<svg class="sd-hero-svg" viewBox="0 0 400 460" aria-label="Hair PRP follicle restoration illustration">
  <rect x="40" y="200" width="320" height="220" rx="16" fill="#F0E2C2" opacity="0.6"/>
  <rect x="40" y="160" width="320" height="45" fill="#D98F86" opacity="0.5"/>
  <g>
    <path d="M120 160 C120 280 140 280 140 160" stroke="#1D1812" stroke-width="2" fill="none"/>
    <circle cx="130" cy="270" r="10" fill="#B88A3C" opacity="0.7"/>
    <path d="M200 160 C200 290 220 290 220 160" stroke="#1D1812" stroke-width="3" fill="none"/>
    <circle cx="210" cy="280" r="14" fill="#B88A3C" opacity="0.8"/>
    <path d="M280 160 C280 270 300 270 300 160" stroke="#1D1812" stroke-width="2" fill="none"/>
    <circle cx="290" cy="265" r="10" fill="#B88A3C" opacity="0.7"/>
  </g>
  <g>
    <animateTransform attributeName="transform" type="translate" values="0,-100; 0,0; 0,0; 0,-100" keyTimes="0; 0.24; 0.86; 1" dur="10s" repeatCount="indefinite"/>
    <path d="M210 80 Q210 130 210 250" stroke="#D8B66A" stroke-width="4" stroke-dasharray="8,4"/>
    <circle cx="210" cy="80" r="14" fill="#B88A3C"/>
  </g>
  <g>
    <animate attributeName="opacity" values="0; 0; 1; 1; 0; 0" keyTimes="0; 0.30; 0.38; 0.86; 0.94; 1" dur="10s" repeatCount="indefinite"/>
    <line x1="205" y1="160" x2="205" y2="60" stroke="#14110D" stroke-width="5" stroke-linecap="round"/>
    <line x1="125" y1="160" x2="125" y2="80" stroke="#14110D" stroke-width="4" stroke-linecap="round"/>
    <line x1="285" y1="160" x2="285" y2="80" stroke="#14110D" stroke-width="4" stroke-linecap="round"/>
  </g>
  <circle cx="210" cy="270" fill="none" stroke="#D8B66A" stroke-width="2.5">
    <animate attributeName="r" values="8; 8; 75; 75; 8" keyTimes="0; 0.66; 0.82; 0.86; 1" dur="10s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0; 0; 0.8; 0; 0; 0" keyTimes="0; 0.66; 0.76; 0.86; 0.90; 1" dur="10s" repeatCount="indefinite"/>
  </circle>
</svg>""",
        "captions": ["1. Blood draw", "2. Swiss centrifuge", "3. Regrowth active"],
        "stats": [
            ("5x", "Platelet concentration", "Swiss sterile tubes yield maximum pure regenerative growth factors."),
            ("88%", "Reduction in shedding", "Patients notice dramatic reduction in daily hair loss within 30 days."),
            ("4", "Initial sessions", "Monthly progressive stimulation protocol for optimal root thickening.")
        ],
        "process_title": "Four steps from consultation to stronger hair",
        "process_sub": "You always know what happens next and how long it takes.",
        "process": [
            ("Trichoscopy analysis", "15 min", "Digital microscopic scalp scan measures follicle density and hair shaft diameter.", "1"),
            ("Gentle blood draw", "5 min", "A standard small sample is placed in high-purity medical separator tubes.", "2"),
            ("Swiss spin", "15 min", "Centrifuge separates gold active platelets and GFC from red blood cells.", "3"),
            ("Micro-injection", "15 min", "Doctor micro-doses growth factors into thinning scalp zones under local cooling.", "4")
        ],
        "compare_before_img": "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=900&q=80",
        "compare_after_img": "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=900&q=80",
        "case_title": "Male androgenetic thinning",
        "case_data": [
            ("Treatment", "Swiss PRP + GFC Growth Factors"),
            ("Duration", "4 months"),
            ("Visits", "4 sessions")
        ],
        "faqs": [
            ("Is hair PRP painful?", "We apply topical anaesthetic gel and pneumatic vibration anaesthesia, making injections easily tolerable."),
            ("How soon will I see results?", "Hair shedding slows dramatically in 3 to 4 weeks. New baby hair growth becomes visible between months 2 and 3."),
            ("Is PRP safe?", "Completely. Because it utilizes your own blood, there is zero risk of allergic reaction, foreign rejection, or infection."),
            ("Can women undergo PRP?", "Yes. PRP is highly effective for female pattern hair loss, hormonal thinning, and post-pregnancy hair shedding."),
            ("How many sessions are required?", "We recommend 4 sessions spaced 4 weeks apart, followed by a maintenance session every 6 months.")
        ],
        "cta_h2": "Reclaim thicker, fuller hair",
        "cta_text": "Scalp mapping appointments are available this week at Skin IQ Clinic. Book your confidential consultation today."
    },

    # 6. HOLLYWOOD SMILE & VENEERS
    {
        "filename": "cosmetic-dentistry.html",
        "title": "Hollywood Smile &amp; Veneers | Skin IQ Clinic Bahria Town",
        "breadcrumb": ("Dental Care", "Hollywood Smile &amp; Veneers"),
        "h1_1": "Chipped, stained teeth?",
        "h1_2": "Design your dream smile.",
        "lead": "Digital Smile Design combined with handcrafted ultrathin e.max porcelain veneers and Philips Zoom whitening. Balanced, symmetrical, and luminous smiles tailored to your facial geometry.",
        "ticks": [
            "Digital 3D smile preview before any procedure starts",
            "Ultra-thin e.max porcelain handcrafted in German labs",
            "Stain-resistant, natural translucency matching real enamel"
        ],
        "hero_photo": "../assets/service-dental-smile.jpg",
        "hero_badges": [
            ("top:8%;left:-8%", "Digital Smile Design"),
            ("bottom:12%;right:-6%", "e.max® Porcelain")
        ],
        "svg": """<svg class="sd-hero-svg" viewBox="0 0 400 460" aria-label="Cosmetic smile design illustration">
  <path d="M40 180 Q200 130 360 180 L360 220 Q200 170 40 220 Z" fill="#D98F86"/>
  <path d="M50 210 Q200 170 350 210 Q200 320 50 210 Z" fill="#14110D"/>
  <g fill="#FFFFFF" stroke="#D8B66A" stroke-width="2">
    <path d="M90 200 C90 280 130 280 130 200 Z"/>
    <path d="M135 195 C135 295 180 295 180 195 Z"/>
    <path d="M185 190 C185 305 235 305 235 190 Z"/>
    <path d="M240 195 C240 295 285 295 285 195 Z"/>
    <path d="M290 200 C290 280 330 280 330 200 Z"/>
  </g>
  <g>
    <animateTransform attributeName="transform" type="translate" values="0,-120; 0,0; 0,0; 0,-120" keyTimes="0; 0.24; 0.86; 1" dur="10s" repeatCount="indefinite"/>
    <line x1="80" y1="120" x2="340" y2="120" stroke="#D8B66A" stroke-width="3" stroke-dasharray="10,6"/>
  </g>
  <g>
    <animate attributeName="opacity" values="0; 0; 1; 1; 0; 0" keyTimes="0; 0.30; 0.38; 0.86; 0.94; 1" dur="10s" repeatCount="indefinite"/>
    <polygon points="210,170 215,185 230,190 215,195 210,210 205,195 190,190 205,185" fill="#D8B66A"/>
  </g>
  <circle cx="210" cy="210" fill="none" stroke="#D8B66A" stroke-width="2.5">
    <animate attributeName="r" values="8; 8; 80; 80; 8" keyTimes="0; 0.66; 0.82; 0.86; 1" dur="10s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0; 0; 0.8; 0; 0; 0" keyTimes="0; 0.66; 0.76; 0.86; 0.90; 1" dur="10s" repeatCount="indefinite"/>
  </circle>
</svg>""",
        "captions": ["1. 3D Smile scan", "2. e.max Crafting", "3. Luminous smile"],
        "stats": [
            ("8", "Shades lighter", "Philips Zoom laser whitening delivers rapid bright results in 45 min."),
            ("15+", "Years lifespan", "High-strength e.max lithium disilicate porcelain resists wear and staining."),
            ("2", "Visits to finish", "Walk away with your finished Hollywood smile in as few as two clinic visits.")
        ],
        "process_title": "Four steps from digital design to confident smile",
        "process_sub": "You always know what happens next and how long it takes.",
        "process": [
            ("Digital Smile Design", "30 min", "3D intraoral scan and facial photographs create an interactive simulation.", "1"),
            ("Smile trial", "30 min", "Try on temporary resin mock-up in your mouth to verify shape, shade, and bite.", "2"),
            ("Precision prep", "60 min", "Ultra-conservative preparation removing as little as 0.3mm of enamel.", "3"),
            ("Bonding &amp; polish", "60 min", "Permanent bonding of custom veneers with dual-cure medical resin.", "4")
        ],
        "compare_before_img": "../assets/service-dental.jpg",
        "compare_after_img": "../assets/service-dental-smile.jpg",
        "case_title": "Full upper cosmetic arch",
        "case_data": [
            ("Treatment", "8 e.max Porcelain Veneers + Zoom Whitening"),
            ("Duration", "10 days"),
            ("Visits", "3")
        ],
        "faqs": [
            ("Do veneers look like fake teeth?", "Not with e.max porcelain. We replicate the micro-texture, light reflection, and incisal translucency of natural enamel."),
            ("How much tooth enamel is removed?", "Very little. Our minimally invasive protocols require only 0.3mm to 0.5mm preparation, keeping your natural teeth sound."),
            ("Will my veneers stain over time?", "No. Medical dental porcelain is completely non-porous and resists staining from tea, coffee, and spices permanently."),
            ("Can I see my smile before committing?", "Yes! Our Digital Smile Design mock-up lets you see and physically preview your new smile in your mouth before treatment."),
            ("What is the recovery period?", "None. You walk out with temporary veneers, and once final veneers are bonded, you eat and speak normally immediately.")
        ],
        "cta_h2": "Smile with total confidence",
        "cta_text": "Schedule a complimentary Digital Smile Design consultation in Bahria Town this week. Discover what your smile can look like."
    },

    # 7. SPINAL CARE & PHYSIOTHERAPY
    {
        "filename": "physiotherapy.html",
        "title": "Spinal Care &amp; Physiotherapy | Skin IQ Clinic Bahria Town",
        "breadcrumb": ("Wellness", "Spinal Care &amp; Physiotherapy"),
        "h1_1": "Chronic back or neck pain?",
        "h1_2": "Restore pain-free motion.",
        "lead": "Doctor-led orthopedic manual therapy, computerized spinal decompression, and dry needling targeted at nerve compression, disc bulges, and postural stiffness.",
        "ticks": [
            "Comprehensive orthopedic &amp; neuro-muscular evaluation",
            "Computerized decompression traction therapy",
            "Personalized rehabilitation &amp; postural correction"
        ],
        "hero_photo": "../assets/service-physio.jpg",
        "hero_badges": [
            ("top:10%;left:-8%", "Computerized Traction"),
            ("bottom:12%;right:-6%", "Pain-Free Mobility")
        ],
        "svg": """<svg class="sd-hero-svg" viewBox="0 0 400 460" aria-label="Spinal decompression therapy illustration">
  <g>
    <rect x="160" y="50" width="80" height="38" rx="8" fill="#E9D3A6" stroke="#D8B66A" stroke-width="1.5"/>
    <rect x="175" y="88" width="50" height="12" rx="4" fill="#D98F86"/>
    <rect x="160" y="100" width="80" height="38" rx="8" fill="#E9D3A6" stroke="#D8B66A" stroke-width="1.5"/>
    <rect x="175" y="138" width="50" height="12" rx="4" fill="#D98F86"/>
    <rect x="160" y="150" width="80" height="38" rx="8" fill="#E9D3A6" stroke="#D8B66A" stroke-width="1.5"/>
    <rect x="175" y="188" width="50" height="10" rx="3" fill="#B88A3C"/>
    <rect x="160" y="198" width="80" height="38" rx="8" fill="#E9D3A6" stroke="#D8B66A" stroke-width="1.5"/>
    <rect x="175" y="236" width="50" height="12" rx="4" fill="#D98F86"/>
    <rect x="160" y="248" width="80" height="38" rx="8" fill="#E9D3A6" stroke="#D8B66A" stroke-width="1.5"/>
  </g>
  <g>
    <animateTransform attributeName="transform" type="translate" values="0,0; 0,-15; 0,-15; 0,0" keyTimes="0; 0.24; 0.86; 1" dur="10s" repeatCount="indefinite"/>
    <polygon points="200,20 185,40 215,40" fill="#B88A3C"/>
  </g>
  <g>
    <animateTransform attributeName="transform" type="translate" values="0,0; 0,15; 0,15; 0,0" keyTimes="0; 0.24; 0.86; 1" dur="10s" repeatCount="indefinite"/>
    <polygon points="200,310 185,290 215,290" fill="#B88A3C"/>
  </g>
  <g>
    <animate attributeName="opacity" values="0; 0; 1; 1; 0; 0" keyTimes="0; 0.30; 0.38; 0.86; 0.94; 1" dur="10s" repeatCount="indefinite"/>
    <rect x="170" y="186" width="60" height="14" rx="5" fill="#D8B66A"/>
  </g>
  <circle cx="200" cy="193" fill="none" stroke="#D8B66A" stroke-width="2.5">
    <animate attributeName="r" values="8; 8; 75; 75; 8" keyTimes="0; 0.66; 0.82; 0.86; 1" dur="10s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0; 0; 0.8; 0; 0; 0" keyTimes="0; 0.66; 0.76; 0.86; 0.90; 1" dur="10s" repeatCount="indefinite"/>
  </circle>
</svg>""",
        "captions": ["1. Spinal scan", "2. Decompression", "3. Free mobility"],
        "stats": [
            ("86%", "Success rate", "Significant pain reduction documented without surgery or invasive injections."),
            ("30", "Minutes per session", "Comfortable, targeted manual therapy and mechanical spinal relief."),
            ("0", "Surgical risks", "Non-invasive, drug-free rehabilitation with long-term postural stability.")
        ],
        "process_title": "Four steps from pain to restored active life",
        "process_sub": "You always know what happens next and how long it takes.",
        "process": [
            ("Clinical diagnosis", "20 min", "Postural check, range of motion, and nerve reflex testing.", "1"),
            ("Spinal decompression", "20 min", "Gentle computerized table unloads compressed lumbar or cervical discs.", "2"),
            ("Manual therapy &amp; dry needling", "15 min", "Myofascial trigger point release restores blood flow and breaks muscle spasm.", "3"),
            ("Rehabilitation exercises", "15 min", "Core stabilizer strengthening exercises designed to prevent pain recurrence.", "4")
        ],
        "compare_before_img": "../assets/service-physio.jpg",
        "compare_after_img": "https://images.pexels.com/photos/4506109/pexels-photo-4506109.jpeg?auto=compress&cs=tinysrgb&w=900",
        "case_title": "L4-L5 lumbar disc bulge",
        "case_data": [
            ("Treatment", "Spinal Decompression + Manual Mobilization"),
            ("Duration", "6 weeks"),
            ("Visits", "8 sessions")
        ],
        "faqs": [
            ("Does spinal decompression hurt?", "No. The procedure is deeply relaxing. Many patients even fall asleep while the computer gently unloads spinal pressure."),
            ("What conditions do you treat?", "Sciatica, herniated discs, chronic neck stiffness, frozen shoulder, knee osteoarthritis, and sports injuries."),
            ("How many visits will I need?", "Most acute pain settles significantly within 4 to 6 sessions; full rehabilitative stabilization typically takes 8 to 10 visits."),
            ("Is dry needling the same as acupuncture?", "No. Dry needling uses Western neuro-anatomy to directly release contracted muscle trigger points and relieve nerve tension."),
            ("Do I need an MRI before starting?", "If you already have MRI or X-ray reports, please bring them along. Otherwise, our doctor will perform clinical diagnostic tests first.")
        ],
        "cta_h2": "Live without persistent pain",
        "cta_text": "Spine and physiotherapy consultation slots are available this week in Bahria Town. Start your recovery journey today."
    }
]

def render_page(svc):
    ticks_html = "\n".join([f'          <li><span class="sd-tick-icon">{CHECKMARK_SVG}</span>{t}</li>' for t in svc["ticks"]])
    
    stats_html = ""
    for i, (num, label, desc) in enumerate(svc["stats"]):
        stats_html += f"""      <div class="sd-stat rv">
        <div class="sd-stat-num" data-target="{num}">0</div>
        <div class="sd-stat-label">{label}</div>
        <div class="sd-stat-desc">{desc}</div>
      </div>
"""

    process_html = ""
    for num, (title, dur, desc, step_n) in enumerate(svc["process"], 1):
        process_html += f"""      <div class="sd-step">
        <div class="sd-step-circle">{num}</div>
        <div>
          <div class="sd-step-dur">{dur}</div>
          <div class="sd-step-title">{title}</div>
          <div class="sd-step-desc">{desc}</div>
        </div>
      </div>
"""

    case_dl = ""
    for dt, dd in svc["case_data"]:
        case_dl += f"          <dt>{dt}</dt><dd>{dd}</dd>\n"

    faqs_html = ""
    for q, a in svc["faqs"]:
        faqs_html += f"""        <details>
          <summary>{q}<span class="plus" aria-hidden="true">+</span></summary>
          <p>{a}</p>
        </details>
"""

    # Hero visual with Dual Views (Clinical Photo + Procedure Blueprint)
    badges_html = ""
    for pos, text in svc["hero_badges"]:
        badges_html += f'<span class="chipf" style="{pos}"><i></i>{text}</span>\n'

    hero_visual_html = f"""<div class="sd-hero-visual">
        <div class="sd-visual-tabs" role="tablist">
          <button class="sd-tab-btn active" data-view="photo" role="tab">✦ Clinical Treatment</button>
          <button class="sd-tab-btn" data-view="blueprint" role="tab">⚙ Procedure Blueprint</button>
        </div>
        
        <div class="sd-visual-stage">
          <!-- 01 REAL TIME CLINICAL PHOTOGRAPHY VIEW -->
          <div class="sd-visual-panel sd-panel-photo">
            <img class="sd-hero-photo" src="{svc['hero_photo']}" alt="{svc['breadcrumb'][1]} at Skin IQ Clinic">
            <div class="sd-photo-overlay"></div>
            <div class="sd-scanline"></div>
            {badges_html}
          </div>

          <!-- 02 ANIMATED CLINICAL PROCEDURE BLUEPRINT -->
          <div class="sd-visual-panel sd-panel-blueprint hide">
            {svc['svg']}
          </div>
        </div>

        <div class="sd-svg-captions">
          <span>{svc['captions'][0]}</span>
          <span>{svc['captions'][1]}</span>
          <span>{svc['captions'][2]}</span>
        </div>
      </div>"""

    # Before / After with REAL PHOTOS
    before_img = svc["compare_before_img"]
    after_img = svc["compare_after_img"]

    compare_html = f"""<div class="sd-compare rv" style="--p:50%">
        <!-- AFTER REAL PHOTO -->
        <img src="{after_img}" alt="After treatment clinical result" loading="lazy">
        
        <!-- BEFORE REAL PHOTO (CLIPPED) -->
        <div class="before-layer">
          <img src="{before_img}" alt="Before treatment baseline" loading="lazy">
        </div>
        
        <div class="sd-bar"></div>
        <div class="sd-knob">{LEFT_RIGHT_SVG}</div>
        <input type="range" min="5" max="95" value="50" aria-label="Before and after clinical comparison slider">
        <span class="tag left">Before</span>
        <span class="tag right">After</span>
      </div>"""

    html = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<title>{svc['title']}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap">
<link rel="stylesheet" href="style.css">
</head>
<body>

{HEADER}

<!-- 1. HERO (always dark --ink background, white text, 72px bottom margin) -->
<section class="sd-hero">
  <div class="wrap">
    <nav class="sd-breadcrumb" aria-label="Breadcrumb">
      <a href="../index.html">Home</a> / <a href="../services.html">{svc['breadcrumb'][0]}</a> / <span>{svc['breadcrumb'][1]}</span>
    </nav>
    <div class="sd-hero-grid">
      <div>
        <h1>{svc['h1_1']}<br><span class="gold">{svc['h1_2']}</span></h1>
        <p class="lead">{svc['lead']}</p>
        <ul class="sd-ticks">
{ticks_html}
        </ul>
        <div class="sd-hero-btns">
          <a class="btn btn-gold" href="#book" data-track="hero-book">Book free consultation</a>
          <a class="btn btn-outline" href="#results" data-track="hero-results">See real results</a>
        </div>
      </div>
      {hero_visual_html}
    </div>
  </div>
</section>

{BOOKING_STRIP}

<!-- 2. STATS (top padding 120px) -->
<section class="sd-stats">
  <div class="wrap">
    <div class="sd-stats-grid">
{stats_html}    </div>
  </div>
</section>

<!-- 3. PROCESS -->
<section class="sd-process">
  <div class="wrap">
    <h2 class="rv">{svc['process_title']}</h2>
    <p class="sub rv">{svc['process_sub']}</p>
    <div class="sd-timeline rv">
      <div class="sd-timeline-line"></div>
{process_html}    </div>
  </div>
</section>

<!-- 4. BEFORE / AFTER (dark section, id="results") -->
<section class="sd-results" id="results">
  <div class="wrap">
    <h2 class="rv">Drag to see the difference</h2>
    <div class="sd-results-grid">
      {compare_html}
      <div class="sd-case-card rv">
        <h3>{svc['case_title']}</h3>
        <dl>
{case_dl}        </dl>
        <a class="btn btn-gold" href="#book" style="margin-top:20px;width:100%;justify-content:center" data-track="case-cta">Get my own plan</a>
        <p class="fine">Illustrative verified patient outcome. Results vary from person to person. Clinical photography shown with patient consent.</p>
      </div>
    </div>
  </div>
</section>

{REVIEWS_SECTION}

<!-- 6. FAQ (--bg-alt background) -->
<section class="sd-faq">
  <div class="wrap">
    <div class="sd-faq-grid">
      <div class="rv">
        <h2>Questions we hear most</h2>
        <p class="wa-link">Can't find yours? <a href="https://wa.me/923000000000?text=Hi%20Skin%20IQ%20Clinic" target="_blank" rel="noopener noreferrer">Ask us on WhatsApp.</a></p>
      </div>
      <div class="rv">
{faqs_html}      </div>
    </div>
  </div>
</section>

<!-- 7. FINAL CTA (dark) -->
<section class="sd-cta" id="book">
  <div class="wrap">
    <div class="sd-cta-grid">
      <div class="rv">
        <h2>{svc['cta_h2']}</h2>
        <p class="cta-text">{svc['cta_text']}</p>
      </div>
      <div class="sd-cta-btns rv">
        <a class="btn btn-gold" href="https://wa.me/923000000000?text=Hi%20Skin%20IQ%20Clinic,%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noopener noreferrer" data-track="cta-book">Book free consultation</a>
        <a class="btn btn-outline" href="tel:+92518449900" data-track="cta-call">Call the clinic</a>
        <a class="btn btn-outline" href="https://wa.me/923000000000" target="_blank" rel="noopener noreferrer" data-track="cta-whatsapp">Message on WhatsApp</a>
      </div>
    </div>
    <p class="disclaimer rv">Results vary from person to person. This page is for information and does not replace a clinical examination.</p>
  </div>
</section>

{FOOTER}

<script src="script.js"></script>
</body>
</html>"""
    return html

for svc in SERVICES:
    content = render_page(svc)
    target = os.path.join(OUTPUT_DIR, svc["filename"])
    with open(target, "w", encoding="utf-8") as f:
        f.write(content)
    print(f"Generated: {target} ({len(content)} bytes)")
