(function () {
	const year = new Date().getFullYear();
	const mount = document.getElementById('site-footer');
	if (!mount) return;

	mount.outerHTML = `
		<footer class="site-footer">
			<div class="container">
				<div class="footer-grid">
					<div>
						<h3>Dominion Medical Centre</h3>
						<ul class="footer-list">
							<li><a href="https://maps.google.com/?q=349+Mt+Albert+Rd,+Mt+Roskill,+Auckland" target="_blank" rel="noopener">349 Mt Albert Rd, Mt Roskill<br />Auckland 1041</a></li>
							<li><strong>Phone:</strong> <a href="tel:+6496204986">09-6204986</a></li>
							<li><strong>Email:</strong> <a href="mailto:contact@dominionmedical.co.nz">contact@dominionmedical.co.nz</a></li>
							<li><strong>HealthLink EDI:</strong> dommcmtr</li>
						</ul>
					</div>

					<div>
						<h3>Hours &amp; Languages</h3>
						<ul class="footer-list">
							<li>Mon–Fri: 9:00am – 1:00pm<br />2:00pm – 5:00pm</li>
							<li>Sat, Sun &amp; Public Holidays: Closed</li>
							<li>Languages: English, 普通话, 粤语</li>
						</ul>
					</div>

					<div>
						<h3>Clinic Info 诊所信息</h3>
						<ul class="footer-list">
							<li><a href="career.html">Join Our Team 加入我们</a></li>
							<li><a href="lab-results-policy.html">Lab Results Policy 检查报告政策</a></li>
							<li><a href="privacy-statement.html">Privacy Statement 隐私声明</a></li>
							<li><a href="https://form.jotform.com/223441001711033">Complaints 反馈与投诉</a></li>
						</ul>
					</div>

					<div>
						<h3>Patient Links 常用链接</h3>
						<ul class="footer-list">
							<li><a href="https://www.adhb.health.nz/your-health/find-an-accident-and-medical-clinic/" target="_blank" rel="noopener">After Hours Clinics 下班后诊所</a></li>
							<li><a href="https://gpappointments.healthnz.govt.nz/book" target="_blank" rel="noopener">After Hours Online GP 网上会诊</a></li>
							<li><a href="https://www.timetoscreen.nz/breast-screening/sign-up/" target="_blank" rel="noopener">BreastScreen 乳房筛查</a></li>
							<li><a href="https://nationalwomenshealth.adhb.govt.nz/our-services/contraception-clinic/" target="_blank" rel="noopener">Free Contraception Clinics 免费避孕</a></li>
							<li><a href="https://www.healthnz.govt.nz/health-topics/keeping-healthy/cancer-screening/bowel-screening" target="_blank" rel="noopener">Bowel Screening 肠道筛查</a></li>
							<li><a href="files/iron-infusion-patient-information-sheet.pdf" target="_blank" rel="noopener">Iron Infusion Info 静脉铁剂输注</a></li>
							<li><a href="files/aclasta-info.pdf" target="_blank" rel="noopener">Aclasta Infusion 唑来膦酸输液</a></li>
						</ul>
					</div>
				</div>

				<div class="footer-bottom">
					<span>This website provides general clinic information only. In an emergency call <strong>111</strong>.</span>
					<span>&copy; ${year} Dominion Medical Centre</span>
				</div>
			</div>
		</footer>
	`;
})();
