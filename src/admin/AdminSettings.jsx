import { useState } from "react";
import "./AdminProduct.css";

export default function AdminSettings() {
  const [activeTab, setActiveTab] = useState("store");
  const [saved, setSaved] = useState(false);

  const [storeSettings, setStoreSettings] = useState({
    storeName: "Luxe Scent",
    tagline: "Premium Fragrances for the Discerning",
    email: "contact@luxescent.com",
    phone: "+91 98765 43210",
    address: "123, MG Road, Lucknow, Uttar Pradesh, 226001",
    currency: "INR",
    logo: null,
    logoPreview: null,
  });

  const [socialSettings, setSocialSettings] = useState({
    instagram: "https://instagram.com/luxescent",
    facebook: "https://facebook.com/luxescent",
    twitter: "https://twitter.com/luxescent",
    youtube: "",
    whatsapp: "+91 98765 43210",
  });

  const [passwordSettings, setPasswordSettings] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setStoreSettings((prev) => ({
          ...prev,
          logo: file,
          logoPreview: reader.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const inputStyle = {
    background: "var(--dark3)",
    border: "0.5px solid var(--border)",
    color: "var(--text)",
    fontFamily: "Jost, sans-serif",
    fontSize: "13px",
    padding: "10px 16px",
    borderRadius: "2px",
    outline: "none",
    width: "100%",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
  };

  const labelStyle = {
    fontSize: "10px",
    letterSpacing: "1.5px",
    color: "var(--muted)",
    display: "block",
    marginBottom: "7px",
    fontWeight: "400",
  };

  const fieldWrap = {
    display: "flex",
    flexDirection: "column",
    marginBottom: "20px",
  };

  const tabs = ["store", "social", "password"];

  return (
    <div className="ap-wrapper">
      {/* HEADER */}
      <div className="ap-header">
        <div>
          <h2 className="ap-title">Settings</h2>
          <p className="ap-sub">STORE CONFIGURATION & PREFERENCES</p>
        </div>
        {saved && (
          <div style={{
            background: "rgba(92,184,122,0.1)",
            border: "0.5px solid var(--green)",
            color: "var(--green)",
            padding: "10px 20px",
            borderRadius: "2px",
            fontSize: "11px",
            letterSpacing: "2px",
          }}>
            ✓ SETTINGS SAVED
          </div>
        )}
      </div>

      {/* TABS */}
      <div style={{
        display: "flex",
        gap: "1px",
        background: "var(--border)",
        marginBottom: "24px",
        border: "0.5px solid var(--border)",
      }}>
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              flex: 1,
              padding: "12px",
              fontFamily: "Jost, sans-serif",
              fontSize: "10px",
              letterSpacing: "2.5px",
              cursor: "pointer",
              border: "none",
              background: activeTab === tab ? "rgba(201,169,110,0.1)" : "var(--dark2)",
              color: activeTab === tab ? "var(--gold)" : "var(--muted)",
              borderBottom: activeTab === tab ? "1.5px solid var(--gold)" : "1.5px solid transparent",
              transition: "all 0.2s",
            }}
          >
            {tab === "store" ? "🏪 STORE INFO" : tab === "social" ? "🔗 SOCIAL LINKS" : "🔒 PASSWORD"}
          </button>
        ))}
      </div>

      {/* STORE INFO TAB */}
      {activeTab === "store" && (
        <div style={{
          background: "var(--dark2)",
          border: "0.5px solid var(--border)",
          borderRadius: "4px",
          padding: "28px",
        }}>
          <h4 style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "18px",
            color: "var(--gold)",
            marginBottom: "24px",
            letterSpacing: "0.5px",
            paddingBottom: "12px",
            borderBottom: "0.5px solid var(--border)",
          }}>
            Store Information
          </h4>

          {/* LOGO */}
          <div style={{ marginBottom: "24px" }}>
            <label style={labelStyle}>STORE LOGO</label>
            <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
              <div style={{
                width: "80px", height: "80px",
                background: "var(--dark4)",
                border: "0.5px solid var(--border)",
                borderRadius: "4px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}>
                {storeSettings.logoPreview ? (
                  <img
                    src={storeSettings.logoPreview}
                    alt="logo"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                ) : (
                  <span style={{ fontSize: "24px", opacity: 0.3 }}>🏪</span>
                )}
              </div>
              <div>
                <label style={{
                  fontFamily: "Jost, sans-serif",
                  fontSize: "10px",
                  letterSpacing: "2px",
                  padding: "8px 18px",
                  borderRadius: "2px",
                  cursor: "pointer",
                  background: "transparent",
                  border: "0.5px solid rgba(201,169,110,0.4)",
                  color: "var(--gold)",
                  display: "inline-block",
                }}>
                  UPLOAD LOGO
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoChange}
                    style={{ display: "none" }}
                  />
                </label>
                <p style={{ fontSize: "11px", color: "var(--muted)", marginTop: "8px" }}>
                  PNG, JPG up to 2MB
                </p>
              </div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            <div style={fieldWrap}>
              <label style={labelStyle}>STORE NAME</label>
              <input
                style={inputStyle}
                value={storeSettings.storeName}
                onChange={(e) => setStoreSettings({ ...storeSettings, storeName: e.target.value })}
              />
            </div>
            <div style={fieldWrap}>
              <label style={labelStyle}>TAGLINE</label>
              <input
                style={inputStyle}
                value={storeSettings.tagline}
                onChange={(e) => setStoreSettings({ ...storeSettings, tagline: e.target.value })}
              />
            </div>
            <div style={fieldWrap}>
              <label style={labelStyle}>CONTACT EMAIL</label>
              <input
                style={inputStyle}
                type="email"
                value={storeSettings.email}
                onChange={(e) => setStoreSettings({ ...storeSettings, email: e.target.value })}
              />
            </div>
            <div style={fieldWrap}>
              <label style={labelStyle}>CONTACT PHONE</label>
              <input
                style={inputStyle}
                value={storeSettings.phone}
                onChange={(e) => setStoreSettings({ ...storeSettings, phone: e.target.value })}
              />
            </div>
            <div style={{ ...fieldWrap, gridColumn: "1 / -1" }}>
              <label style={labelStyle}>STORE ADDRESS</label>
              <textarea
                style={{
                  ...inputStyle,
                  resize: "vertical",
                  minHeight: "80px",
                  lineHeight: "1.6",
                }}
                value={storeSettings.address}
                onChange={(e) => setStoreSettings({ ...storeSettings, address: e.target.value })}
              />
            </div>
            <div style={fieldWrap}>
              <label style={labelStyle}>CURRENCY</label>
              <select
                style={{ ...inputStyle, cursor: "pointer" }}
                value={storeSettings.currency}
                onChange={(e) => setStoreSettings({ ...storeSettings, currency: e.target.value })}
              >
                <option value="INR">INR — Indian Rupee (₹)</option>
                <option value="USD">USD — US Dollar ($)</option>
                <option value="EUR">EUR — Euro (€)</option>
                <option value="GBP">GBP — British Pound (£)</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* SOCIAL LINKS TAB */}
      {activeTab === "social" && (
        <div style={{
          background: "var(--dark2)",
          border: "0.5px solid var(--border)",
          borderRadius: "4px",
          padding: "28px",
        }}>
          <h4 style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "18px",
            color: "var(--gold)",
            marginBottom: "24px",
            letterSpacing: "0.5px",
            paddingBottom: "12px",
            borderBottom: "0.5px solid var(--border)",
          }}>
            Social Media Links
          </h4>

          {[
            { key: "instagram", label: "INSTAGRAM", placeholder: "https://instagram.com/yourstore", icon: "📸" },
            { key: "facebook", label: "FACEBOOK", placeholder: "https://facebook.com/yourstore", icon: "📘" },
            { key: "twitter", label: "TWITTER / X", placeholder: "https://twitter.com/yourstore", icon: "🐦" },
            { key: "youtube", label: "YOUTUBE", placeholder: "https://youtube.com/@yourstore", icon: "▶️" },
            { key: "whatsapp", label: "WHATSAPP NUMBER", placeholder: "+91 98765 43210", icon: "💬" },
          ].map((field) => (
            <div key={field.key} style={{ ...fieldWrap }}>
              <label style={labelStyle}>{field.icon} {field.label}</label>
              <input
                style={inputStyle}
                value={socialSettings[field.key]}
                placeholder={field.placeholder}
                onChange={(e) =>
                  setSocialSettings({ ...socialSettings, [field.key]: e.target.value })
                }
              />
            </div>
          ))}
        </div>
      )}

      {/* PASSWORD TAB */}
      {activeTab === "password" && (
        <div style={{
          background: "var(--dark2)",
          border: "0.5px solid var(--border)",
          borderRadius: "4px",
          padding: "28px",
          maxWidth: "500px",
        }}>
          <h4 style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "18px",
            color: "var(--gold)",
            marginBottom: "24px",
            letterSpacing: "0.5px",
            paddingBottom: "12px",
            borderBottom: "0.5px solid var(--border)",
          }}>
            Change Password
          </h4>

          {[
            { key: "currentPassword", label: "CURRENT PASSWORD" },
            { key: "newPassword", label: "NEW PASSWORD" },
            { key: "confirmPassword", label: "CONFIRM NEW PASSWORD" },
          ].map((field) => (
            <div key={field.key} style={fieldWrap}>
              <label style={labelStyle}>{field.label}</label>
              <input
                style={inputStyle}
                type="password"
                value={passwordSettings[field.key]}
                onChange={(e) =>
                  setPasswordSettings({ ...passwordSettings, [field.key]: e.target.value })
                }
                placeholder="••••••••"
              />
            </div>
          ))}

          {passwordSettings.newPassword &&
            passwordSettings.confirmPassword &&
            passwordSettings.newPassword !== passwordSettings.confirmPassword && (
            <p style={{ color: "var(--red)", fontSize: "12px", marginTop: "-12px", marginBottom: "16px" }}>
              ✕ Passwords do not match
            </p>
          )}
        </div>
      )}

      {/* SAVE BUTTON */}
      <div style={{ marginTop: "24px", display: "flex", gap: "12px" }}>
        <button
          onClick={handleSave}
          style={{
            fontFamily: "Jost, sans-serif",
            fontSize: "10px",
            letterSpacing: "2.5px",
            padding: "12px 32px",
            borderRadius: "2px",
            cursor: "pointer",
            background: "rgba(201,169,110,0.1)",
            border: "0.5px solid var(--gold)",
            color: "var(--gold)",
            transition: "all 0.2s",
          }}
        >
          SAVE SETTINGS
        </button>
        <button
          style={{
            fontFamily: "Jost, sans-serif",
            fontSize: "10px",
            letterSpacing: "2.5px",
            padding: "12px 32px",
            borderRadius: "2px",
            cursor: "pointer",
            background: "transparent",
            border: "0.5px solid var(--border)",
            color: "var(--muted)",
            transition: "all 0.2s",
          }}
        >
          RESET
        </button>
      </div>
    </div>
  );
}