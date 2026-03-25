import{d as h,s as y}from"./chunk-VXW55CB4.js";var z=(()=>{class o{exporterDocument(t){this.exporterDocumentAsync(t)}exporterDocumentAsync(t){return h(this,null,function*(){let p="facturepro-pdf-preview",n=window.document,x=n.getElementById(p);x&&x.remove();let e=n.createElement("div");e.id=p,e.style.position="fixed",e.style.left="-99999px",e.style.top="0",e.style.width="794px",e.style.background="#fff",e.style.padding="24px",e.style.fontFamily="Arial, sans-serif",e.style.color="#0F172A";let v=t.type==="devis"?"DEVIS":t.type==="facture"?"FACTURE":"BON DE LIVRAISON",m=t.lignes.map(i=>{let b=`${i.remise}%`;return`
          <tr>
            <td style="padding:8px 6px;border:1px solid #E2E8F0;font-size:12px;">${this.escapeHtml(i.designation)}</td>
            <td style="padding:8px 6px;border:1px solid #E2E8F0;font-size:12px;text-align:right;">${i.quantite}</td>
            <td style="padding:8px 6px;border:1px solid #E2E8F0;font-size:12px;text-align:right;">${this.formatMoney(i.prixUnitaire)}</td>
            <td style="padding:8px 6px;border:1px solid #E2E8F0;font-size:12px;text-align:right;">${i.tva}%</td>
            <td style="padding:8px 6px;border:1px solid #E2E8F0;font-size:12px;text-align:right;">${b}</td>
            <td style="padding:8px 6px;border:1px solid #E2E8F0;font-size:12px;text-align:right;">${this.formatMoney(i.totalHT)}</td>
            <td style="padding:8px 6px;border:1px solid #E2E8F0;font-size:12px;text-align:right;">${this.formatMoney(i.totalTTC)}</td>
          </tr>
        `}).join("");e.innerHTML=`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:16px;">
        <div>
          <div style="font-size:18px;font-weight:700;">FacturePro</div>
          <div style="margin-top:6px;color:#64748B;font-size:12px;">${v}</div>
        </div>
        <div style="text-align:right;">
          <div style="font-weight:700;font-size:14px;">${this.escapeHtml(t.numero)}</div>
          <div style="margin-top:6px;color:#64748B;font-size:12px;">Cr\xE9\xE9 le : ${this.formatDate(t.dateCreation)}</div>
          <div style="color:#64748B;font-size:12px;">\xC9ch\xE9ance : ${this.formatDate(t.dateEcheance)}</div>
        </div>
      </div>

      <div style="display:flex;gap:16px;margin-bottom:16px;">
        <div style="flex:1;border:1px solid #E2E8F0;border-radius:8px;padding:12px;">
          <div style="font-size:12px;color:#64748B;margin-bottom:6px;font-weight:700;">Client</div>
          <div style="font-size:12px;">${this.escapeHtml(t.client.nom)}</div>
          <div style="font-size:12px;color:#64748B;margin-top:4px;">${this.escapeHtml(t.client.email)}</div>
          <div style="font-size:12px;color:#64748B;">${this.escapeHtml(t.client.telephone)}</div>
          <div style="font-size:12px;color:#64748B;margin-top:4px;">${this.escapeHtml(t.client.adresse)}, ${this.escapeHtml(t.client.codePostal)} ${this.escapeHtml(t.client.ville)}</div>
        </div>
        <div style="flex:1;border:1px solid #E2E8F0;border-radius:8px;padding:12px;">
          <div style="font-size:12px;color:#64748B;margin-bottom:6px;font-weight:700;">Statut</div>
          <div style="font-size:12px;font-weight:700;">${this.escapeHtml(t.statut)}</div>
        </div>
      </div>

      <table style="width:100%;border-collapse:collapse;margin-bottom:16px;">
        <thead>
          <tr>
            <th style="padding:8px 6px;border:1px solid #E2E8F0;background:#EFF6FF;font-size:12px;">D\xE9signation</th>
            <th style="padding:8px 6px;border:1px solid #E2E8F0;background:#EFF6FF;font-size:12px;width:60px;">Qt\xE9</th>
            <th style="padding:8px 6px;border:1px solid #E2E8F0;background:#EFF6FF;font-size:12px;width:90px;">Prix HT</th>
            <th style="padding:8px 6px;border:1px solid #E2E8F0;background:#EFF6FF;font-size:12px;width:60px;">TVA</th>
            <th style="padding:8px 6px;border:1px solid #E2E8F0;background:#EFF6FF;font-size:12px;width:70px;">Remise</th>
            <th style="padding:8px 6px;border:1px solid #E2E8F0;background:#EFF6FF;font-size:12px;width:90px;">Total HT</th>
            <th style="padding:8px 6px;border:1px solid #E2E8F0;background:#EFF6FF;font-size:12px;width:90px;">Total TTC</th>
          </tr>
        </thead>
        <tbody>
          ${m}
        </tbody>
      </table>

      <div style="display:flex;justify-content:flex-end;gap:12px;">
        <div style="border:1px solid #E2E8F0;border-radius:8px;padding:12px;min-width:240px;">
          <div style="display:flex;justify-content:space-between;font-size:12px;color:#64748B;"><span>Total HT</span><span>${this.formatMoney(t.totalHT)}</span></div>
          <div style="display:flex;justify-content:space-between;font-size:12px;color:#64748B;margin-top:6px;"><span>Total TVA</span><span>${this.formatMoney(t.totalTVA)}</span></div>
          <div style="display:flex;justify-content:space-between;font-size:16px;font-weight:700;margin-top:10px;border-top:1px solid #E2E8F0;padding-top:10px;"><span>Total TTC</span><span>${this.formatMoney(t.totalTTC)}</span></div>
        </div>
      </div>

      ${t.notes?`<div style="margin-top:16px;border:1px solid #E2E8F0;border-radius:8px;padding:12px;"><div style="font-size:12px;color:#64748B;font-weight:700;margin-bottom:6px;">Notes</div><div style="font-size:12px;white-space:pre-wrap;">${this.escapeHtml(t.notes)}</div></div>`:""}
      ${t.conditions?`<div style="margin-top:12px;border:1px solid #E2E8F0;border-radius:8px;padding:12px;"><div style="font-size:12px;color:#64748B;font-weight:700;margin-bottom:6px;">Conditions</div><div style="font-size:12px;white-space:pre-wrap;">${this.escapeHtml(t.conditions)}</div></div>`:""}
    `,n.body.appendChild(e);let d=window;if(!d.html2canvas||!d.jspdf?.jsPDF)throw new Error("jsPDF/html2canvas non disponibles. Assurez-vous de charger les scripts depuis index.html.");let r=yield d.html2canvas(e,{scale:2,useCORS:!0}),c=r.toDataURL("image/png"),F=d.jspdf.jsPDF,s=new F("p","pt","a4"),E=s.internal.pageSize.getWidth(),f=s.internal.pageSize.getHeight(),l=E,g=r.height*l/r.width,a=0;if(s.addImage(c,"PNG",0,a,l,g),g>f){let i=f;s.clear(),a=0,s.addImage(c,"PNG",0,a,l,i)}s.save(`${t.numero}.pdf`),e.remove()})}escapeHtml(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}formatMoney(t){return new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR"}).format(t)}formatDate(t){return new Intl.DateTimeFormat("fr-FR").format(t)}static{this.\u0275fac=function(p){return new(p||o)}}static{this.\u0275prov=y({token:o,factory:o.\u0275fac,providedIn:"root"})}}return o})();export{z as a};
