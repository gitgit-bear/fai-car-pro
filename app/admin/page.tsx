"use client";

import { useState } from "react";
import type { SiteContent } from "@/lib/content";

function moveItem<T>(arr: T[], from: number, to: number): T[] {
  const next = [...arr];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

export default function AdminPage() {
  const [key, setKey] = useState("");
  const [content, setContent] = useState<SiteContent | null>(null);
  const [status, setStatus] = useState("請先輸入管理密碼並載入內容。");
  const [uploading, setUploading] = useState(false);
  const [dragService, setDragService] = useState<number | null>(null);
  const [dragFaq, setDragFaq] = useState<number | null>(null);
  const [dragGallery, setDragGallery] = useState<number | null>(null);

  async function loadContent() {
    const res = await fetch("/api/admin/content", {
      headers: { "x-admin-key": key }
    });
    if (!res.ok) {
      setStatus("密碼錯誤或無法載入。");
      return;
    }
    const data = await res.json();
    setContent(data);
    setStatus("載入成功，可透過 GUI 直接編輯文字與圖片。");
  }

  async function saveContent() {
    if (!content) {
      setStatus("請先載入內容。");
      return;
    }
    const res = await fetch("/api/admin/content", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "x-admin-key": key
      },
      body: JSON.stringify(content)
    });
    if (!res.ok) {
      setStatus("儲存失敗，請檢查密碼。");
      return;
    }
    setStatus("草稿儲存成功。可按「一鍵預覽」查看，確認後再「一鍵發佈」。");
  }

  async function enablePreview() {
    if (!content) {
      setStatus("請先載入內容。");
      return;
    }
    await saveContent();
    const res = await fetch("/api/admin/preview", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-key": key
      },
      body: JSON.stringify({ action: "enable" })
    });
    if (!res.ok) {
      setStatus("啟用預覽失敗。");
      return;
    }
    setStatus("預覽模式已啟用，已開新分頁查看草稿內容。");
    window.open("/", "_blank");
  }

  async function disablePreview() {
    const res = await fetch("/api/admin/preview", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-key": key
      },
      body: JSON.stringify({ action: "disable" })
    });
    if (!res.ok) {
      setStatus("關閉預覽失敗。");
      return;
    }
    setStatus("預覽模式已關閉，網站顯示正式發佈版本。");
  }

  async function publishNow() {
    if (!content) {
      setStatus("請先載入內容。");
      return;
    }
    await saveContent();
    const res = await fetch("/api/admin/publish", {
      method: "POST",
      headers: { "x-admin-key": key }
    });
    if (!res.ok) {
      setStatus("發佈失敗。");
      return;
    }
    await disablePreview();
    setStatus("已一鍵發佈成功，正式站點已更新。");
  }

  async function uploadLogo(file: File) {
    setUploading(true);
    const form = new FormData();
    form.append("file", file);
    const res = await fetch("/api/admin/upload", {
      method: "POST",
      headers: { "x-admin-key": key },
      body: form
    });
    setUploading(false);
    if (!res.ok) {
      setStatus("圖片上傳失敗，請檢查密碼或檔案。");
      return;
    }
    const data = (await res.json()) as { url: string };
    setContent((prev) => (prev ? { ...prev, site: { ...prev.site, logo: data.url } } : prev));
    setStatus("圖片上傳成功，記得按「儲存更新」。");
  }

  async function uploadHeroImage(file: File) {
    setUploading(true);
    const form = new FormData();
    form.append("file", file);
    const res = await fetch("/api/admin/upload", {
      method: "POST",
      headers: { "x-admin-key": key },
      body: form
    });
    setUploading(false);
    if (!res.ok) {
      setStatus("主頁圖片上傳失敗。");
      return;
    }
    const data = (await res.json()) as { url: string };
    setContent((prev) => (prev ? { ...prev, site: { ...prev.site, heroImage: data.url } } : prev));
    setStatus("主頁圖片已上傳，記得按「儲存草稿」。");
  }

  function updateServiceIncludes(index: number, text: string) {
    const lines = text
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    setContent((prev) => {
      if (!prev) return prev;
      const next = [...prev.services];
      next[index] = { ...next[index], includes: lines };
      return { ...prev, services: next };
    });
  }

  async function uploadGalleryImage(file: File, index: number) {
    setUploading(true);
    const form = new FormData();
    form.append("file", file);
    const res = await fetch("/api/admin/upload", {
      method: "POST",
      headers: { "x-admin-key": key },
      body: form
    });
    setUploading(false);
    if (!res.ok) {
      setStatus("Gallery 圖片上傳失敗。");
      return;
    }
    const data = (await res.json()) as { url: string };
    setContent((prev) => {
      if (!prev) return prev;
      const next = [...prev.gallery];
      next[index] = { ...next[index], image: data.url };
      return { ...prev, gallery: next };
    });
    setStatus("Gallery 圖片已上傳，記得按「儲存更新」。");
  }

  return (
    <main className="container-max section-space">
      <h1 className="text-3xl font-semibold">後台管理</h1>
      <p className="mt-2 text-sm text-muted">管理品牌資料、服務、FAQ。預設密碼：fai-admin-1234（建議用環境變數 ADMIN_KEY 覆蓋）。</p>

      <div className="mt-6 card-premium p-6">
        <label className="grid gap-2 text-sm">
          管理密碼
          <input
            type="password"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            className="rounded-lg border border-line bg-panelSoft px-3 py-2"
            placeholder="輸入後台密碼"
          />
        </label>
        <div className="mt-4 flex gap-3">
          <button onClick={loadContent} className="btn-secondary">
            載入內容
          </button>
          <button onClick={saveContent} className="btn-primary">
            儲存草稿
          </button>
          <button onClick={enablePreview} className="btn-secondary">
            一鍵預覽
          </button>
          <button onClick={publishNow} className="btn-primary">
            一鍵發佈
          </button>
          <button onClick={disablePreview} className="btn-secondary">
            關閉預覽
          </button>
        </div>
        <p className="mt-3 text-sm text-muted">{status}</p>
      </div>

      {content ? (
        <>
          <section className="mt-6 card-premium p-6">
            <h2 className="text-xl font-semibold">品牌與聯絡資料</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <label className="grid gap-2 text-sm">
                品牌名稱
                <input
                  value={content.site.brand}
                  onChange={(e) => setContent({ ...content, site: { ...content.site, brand: e.target.value } })}
                  className="rounded-lg border border-line bg-panelSoft px-3 py-2"
                />
              </label>
              <label className="grid gap-2 text-sm">
                WhatsApp 號碼 (例如 85265711981)
                <input
                  value={content.site.whatsappNumber}
                  onChange={(e) => setContent({ ...content, site: { ...content.site, whatsappNumber: e.target.value } })}
                  className="rounded-lg border border-line bg-panelSoft px-3 py-2"
                />
              </label>
              <label className="grid gap-2 text-sm">
                聯絡電話顯示
                <input
                  value={content.site.phone}
                  onChange={(e) => setContent({ ...content, site: { ...content.site, phone: e.target.value } })}
                  className="rounded-lg border border-line bg-panelSoft px-3 py-2"
                />
              </label>
              <label className="grid gap-2 text-sm">
                電話連結 (例如 +85265711981)
                <input
                  value={content.site.phoneLink}
                  onChange={(e) => setContent({ ...content, site: { ...content.site, phoneLink: e.target.value } })}
                  className="rounded-lg border border-line bg-panelSoft px-3 py-2"
                />
              </label>
              <label className="grid gap-2 text-sm">
                地址
                <input
                  value={content.site.address}
                  onChange={(e) => setContent({ ...content, site: { ...content.site, address: e.target.value } })}
                  className="rounded-lg border border-line bg-panelSoft px-3 py-2"
                />
              </label>
              <label className="grid gap-2 text-sm">
                營業時間
                <input
                  value={content.site.hours}
                  onChange={(e) => setContent({ ...content, site: { ...content.site, hours: e.target.value } })}
                  className="rounded-lg border border-line bg-panelSoft px-3 py-2"
                />
              </label>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
              <label className="grid gap-2 text-sm">
                Logo 圖片 URL
                <input
                  value={content.site.logo}
                  onChange={(e) => setContent({ ...content, site: { ...content.site, logo: e.target.value } })}
                  className="rounded-lg border border-line bg-panelSoft px-3 py-2"
                />
              </label>
              <label className="btn-secondary cursor-pointer">
                {uploading ? "上傳中..." : "上傳新 Logo"}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) void uploadLogo(file);
                  }}
                />
              </label>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
              <label className="grid gap-2 text-sm">
                主頁 Hero 圖片 URL
                <input
                  value={content.site.heroImage}
                  onChange={(e) => setContent({ ...content, site: { ...content.site, heroImage: e.target.value } })}
                  className="rounded-lg border border-line bg-panelSoft px-3 py-2"
                />
              </label>
              <label className="btn-secondary cursor-pointer">
                {uploading ? "上傳中..." : "上傳主頁圖片"}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) void uploadHeroImage(file);
                  }}
                />
              </label>
            </div>
          </section>

          <section className="mt-6 card-premium p-6">
            <h2 className="text-xl font-semibold">首頁賣點</h2>
            <div className="mt-4 space-y-4">
              {content.highlights.map((item, i) => (
                <div key={`${item.title}-${i}`} className="grid gap-3 rounded-xl border border-line p-4 md:grid-cols-2">
                  <input
                    value={item.title}
                    onChange={(e) => {
                      const next = [...content.highlights];
                      next[i] = { ...next[i], title: e.target.value };
                      setContent({ ...content, highlights: next });
                    }}
                    className="rounded-lg border border-line bg-panelSoft px-3 py-2"
                  />
                  <input
                    value={item.desc}
                    onChange={(e) => {
                      const next = [...content.highlights];
                      next[i] = { ...next[i], desc: e.target.value };
                      setContent({ ...content, highlights: next });
                    }}
                    className="rounded-lg border border-line bg-panelSoft px-3 py-2"
                  />
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6 card-premium p-6">
            <h2 className="text-xl font-semibold">服務與價格</h2>
            <button
              className="btn-secondary mt-3"
              onClick={() =>
                setContent((prev) =>
                  prev
                    ? {
                        ...prev,
                        services: [
                          ...prev.services,
                          {
                            name: "新服務",
                            summary: "請輸入服務簡介",
                            target: "請輸入適合對象",
                            includes: ["項目 1", "項目 2"],
                            duration: "請輸入時間",
                            price: "HK$0"
                          }
                        ]
                      }
                    : prev
                )
              }
            >
              + 新增服務
            </button>
            <div className="mt-4 space-y-4">
              {content.services.map((item, i) => (
                <div
                  key={`${item.name}-${i}`}
                  draggable
                  onDragStart={() => setDragService(i)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    if (dragService === null || dragService === i) return;
                    setContent((prev) => (prev ? { ...prev, services: moveItem(prev.services, dragService, i) } : prev));
                    setDragService(null);
                  }}
                  className="rounded-xl border border-line p-4"
                >
                  <div className="mb-3 flex gap-2">
                    <span className="rounded-md border border-line bg-panelSoft px-2 py-1 text-xs text-muted">拖拉排序</span>
                    <button
                      className="rounded-md border border-red-200 px-2 py-1 text-xs text-red-600"
                      onClick={() =>
                        setContent((prev) =>
                          prev ? { ...prev, services: prev.services.filter((_, idx) => idx !== i) } : prev
                        )
                      }
                    >
                      刪除
                    </button>
                  </div>
                  <div className="grid gap-3 md:grid-cols-2">
                    <input
                      value={item.name}
                      onChange={(e) => {
                        const next = [...content.services];
                        next[i] = { ...next[i], name: e.target.value };
                        setContent({ ...content, services: next });
                      }}
                      className="rounded-lg border border-line bg-panelSoft px-3 py-2"
                      placeholder="服務名稱"
                    />
                    <input
                      value={item.price}
                      onChange={(e) => {
                        const next = [...content.services];
                        next[i] = { ...next[i], price: e.target.value };
                        setContent({ ...content, services: next });
                      }}
                      className="rounded-lg border border-line bg-panelSoft px-3 py-2"
                      placeholder="價格"
                    />
                    <input
                      value={item.summary}
                      onChange={(e) => {
                        const next = [...content.services];
                        next[i] = { ...next[i], summary: e.target.value };
                        setContent({ ...content, services: next });
                      }}
                      className="rounded-lg border border-line bg-panelSoft px-3 py-2 md:col-span-2"
                      placeholder="簡介"
                    />
                    <input
                      value={item.target}
                      onChange={(e) => {
                        const next = [...content.services];
                        next[i] = { ...next[i], target: e.target.value };
                        setContent({ ...content, services: next });
                      }}
                      className="rounded-lg border border-line bg-panelSoft px-3 py-2"
                      placeholder="適合對象"
                    />
                    <input
                      value={item.duration}
                      onChange={(e) => {
                        const next = [...content.services];
                        next[i] = { ...next[i], duration: e.target.value };
                        setContent({ ...content, services: next });
                      }}
                      className="rounded-lg border border-line bg-panelSoft px-3 py-2"
                      placeholder="預計時間"
                    />
                  </div>
                  <label className="mt-3 grid gap-2 text-sm">
                    包含內容（每行一項）
                    <textarea
                      value={item.includes.join("\n")}
                      onChange={(e) => updateServiceIncludes(i, e.target.value)}
                      className="min-h-24 rounded-lg border border-line bg-panelSoft px-3 py-2"
                    />
                  </label>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6 card-premium p-6">
            <h2 className="text-xl font-semibold">FAQ</h2>
            <button
              className="btn-secondary mt-3"
              onClick={() =>
                setContent((prev) =>
                  prev ? { ...prev, faqs: [...prev.faqs, { q: "新問題", a: "請輸入答案" }] } : prev
                )
              }
            >
              + 新增 FAQ
            </button>
            <div className="mt-4 space-y-4">
              {content.faqs.map((item, i) => (
                <div
                  key={`${item.q}-${i}`}
                  draggable
                  onDragStart={() => setDragFaq(i)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    if (dragFaq === null || dragFaq === i) return;
                    setContent((prev) => (prev ? { ...prev, faqs: moveItem(prev.faqs, dragFaq, i) } : prev));
                    setDragFaq(null);
                  }}
                  className="rounded-xl border border-line p-4"
                >
                  <div className="mb-3 flex gap-2">
                    <span className="rounded-md border border-line bg-panelSoft px-2 py-1 text-xs text-muted">拖拉排序</span>
                    <button
                      className="rounded-md border border-red-200 px-2 py-1 text-xs text-red-600"
                      onClick={() =>
                        setContent((prev) => (prev ? { ...prev, faqs: prev.faqs.filter((_, idx) => idx !== i) } : prev))
                      }
                    >
                      刪除
                    </button>
                  </div>
                  <input
                    value={item.q}
                    onChange={(e) => {
                      const next = [...content.faqs];
                      next[i] = { ...next[i], q: e.target.value };
                      setContent({ ...content, faqs: next });
                    }}
                    className="w-full rounded-lg border border-line bg-panelSoft px-3 py-2"
                    placeholder="問題"
                  />
                  <textarea
                    value={item.a}
                    onChange={(e) => {
                      const next = [...content.faqs];
                      next[i] = { ...next[i], a: e.target.value };
                      setContent({ ...content, faqs: next });
                    }}
                    className="mt-3 min-h-20 w-full rounded-lg border border-line bg-panelSoft px-3 py-2"
                    placeholder="答案"
                  />
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6 card-premium p-6">
            <h2 className="text-xl font-semibold">圖片庫 Gallery 管理</h2>
            <button
              className="btn-secondary mt-3"
              onClick={() =>
                setContent((prev) =>
                  prev
                    ? {
                        ...prev,
                        gallery: [...prev.gallery, { category: "新分類", image: "/brand-logo.png", note: "請輸入案例說明" }]
                      }
                    : prev
                )
              }
            >
              + 新增案例
            </button>
            <div className="mt-4 space-y-4">
              {content.gallery.map((item, i) => (
                <div
                  key={`${item.category}-${i}`}
                  draggable
                  onDragStart={() => setDragGallery(i)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    if (dragGallery === null || dragGallery === i) return;
                    setContent((prev) => (prev ? { ...prev, gallery: moveItem(prev.gallery, dragGallery, i) } : prev));
                    setDragGallery(null);
                  }}
                  className="rounded-xl border border-line p-4"
                >
                  <div className="mb-3 flex gap-2">
                    <span className="rounded-md border border-line bg-panelSoft px-2 py-1 text-xs text-muted">拖拉排序</span>
                    <button
                      className="rounded-md border border-red-200 px-2 py-1 text-xs text-red-600"
                      onClick={() =>
                        setContent((prev) =>
                          prev ? { ...prev, gallery: prev.gallery.filter((_, idx) => idx !== i) } : prev
                        )
                      }
                    >
                      刪除
                    </button>
                  </div>
                  <div className="grid gap-3 md:grid-cols-2">
                    <input
                      value={item.category}
                      onChange={(e) => {
                        const next = [...content.gallery];
                        next[i] = { ...next[i], category: e.target.value };
                        setContent({ ...content, gallery: next });
                      }}
                      className="rounded-lg border border-line bg-panelSoft px-3 py-2"
                      placeholder="分類"
                    />
                    <input
                      value={item.image}
                      onChange={(e) => {
                        const next = [...content.gallery];
                        next[i] = { ...next[i], image: e.target.value };
                        setContent({ ...content, gallery: next });
                      }}
                      className="rounded-lg border border-line bg-panelSoft px-3 py-2"
                      placeholder="圖片 URL"
                    />
                    <textarea
                      value={item.note}
                      onChange={(e) => {
                        const next = [...content.gallery];
                        next[i] = { ...next[i], note: e.target.value };
                        setContent({ ...content, gallery: next });
                      }}
                      className="min-h-20 rounded-lg border border-line bg-panelSoft px-3 py-2 md:col-span-2"
                      placeholder="案例說明"
                    />
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <label className="btn-secondary cursor-pointer">
                      {uploading ? "上傳中..." : "上傳圖片"}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) void uploadGalleryImage(file, i);
                        }}
                      />
                    </label>
                    <span className="text-xs text-muted">可拖拉排序，儲存後會同步前台展示次序</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      ) : null}
    </main>
  );
}
