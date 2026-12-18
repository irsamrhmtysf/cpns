// Browser integration regression: load after app.js, then call this function in the page.
window.runFormationSortRegressionTests = function () {
  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  if (selectedFormationRecord) {
    throw new Error("Close the formation detail panel before running the browser regression test.");
  }

  const originalRecords = formationRecords;
  const originalRecordOrder = formationRecordOrder;
  const originalStringCount = formationStringTable.length;
  const originalShownCount = shownFormationCount;
  const originalSort = formationSortOrder.value;
  const originalControls = {
    event: formationEventFilter.value,
    kind: formationKindFilter.value,
    program: formationProgramFilter.value,
    level: formationEducationLevelFilter.value,
    agency: document.querySelector("#formationAgencyFilter").value,
    location: document.querySelector("#formationLocationFilter").value,
    type: document.querySelector("#formationTypeFilter").value,
    job: document.querySelector("#formationJobFilter").value,
  };
  const originalSourceOrder = originalRecords.slice(0, 50).map((record) => getFormationField(record, "id"));

  try {
    const seed = originalRecords[0];
    const makeRecord = (quota, title, program = "Global Sort Program", agency = "Global Sort Agency") => {
      const record = seed.slice();
      const setField = (field, value) => {
        const index = formationRecordFieldIndexes[field];
        if (formationStringFieldIndexes.has(index) && value != null) {
          record[index] = formationStringTable.push(String(value)) - 1;
        } else {
          record[index] = value;
        }
      };
      setField("jumlah", quota);
      setField("nama_jabatan", title);
      setField("nama_pendidikan", program);
      setField("instansi", agency);
      setField("lokasi_formasi", "Global Sort Location");
      return record;
    };

    const matchingRecords = Array.from({ length: 45 }, (_, index) =>
      makeRecord(index + 1, `Global Sort Job ${String(index + 1).padStart(2, "0")}`));
    const matchingSourceQuotaOrder = matchingRecords.map((record) => getFormationSortNumber(record, "jumlah"));
    const excludedHighQuotaRecord = makeRecord(999, "Excluded High Quota", "Different Program");
    formationRecords = [...matchingRecords, excludedHighQuotaRecord];
    formationRecordOrder = new Map(formationRecords.map((record, index) => [record, index]));

    formationEventFilter.value = "";
    formationKindFilter.value = "";
    formationProgramFilter.value = "global sort program";
    formationEducationLevelFilter.value = "";
    document.querySelector("#formationAgencyFilter").value = "global sort agency";
    document.querySelector("#formationLocationFilter").value = "global sort location";
    document.querySelector("#formationTypeFilter").value = "";
    document.querySelector("#formationJobFilter").value = "";
    formationSortOrder.value = "quota-desc";
    renderFormationResults(true);

    const quotas = () => [...document.querySelectorAll(".formation-quota strong")]
      .map((element) => Number(element.textContent.replace(/\./g, "")));
    const expectedQuotas = (from, to) => Array.from({ length: from - to + 1 }, (_, index) => from - index);
    const firstPage = quotas();
    assert(matchingFormations.length === 45, "Filters should exclude the high-quota record outside the active program.");
    const filteredCount = matchingFormations.length;
    assert(formationResultsSummary.textContent.includes("20 dari 45"), "The first page should report 20 of the 45 filtered matches.");
    assert(JSON.stringify(firstPage) === JSON.stringify(expectedQuotas(45, 26)), "A matching record from the source's later page must rank on page one after sorting.");
    assert(document.querySelector(".formation-card h3").textContent === "Global Sort Job 45", "The page-one leader should be the matching record with the highest quota.");

    const agencyMark = document.querySelector(".formation-card .formation-agency-mark");
    assert(agencyMark.textContent === "GSA" && agencyMark.getAttribute("aria-hidden") === "true", "Agency initials should appear decoratively while the full agency name remains readable.");
    loadMoreFormations.click();
    const secondPageWindow = quotas();
    assert(secondPageWindow.length === 40, "Loading the next page should show 40 globally sorted records.");
    assert(JSON.stringify(secondPageWindow.slice(20)) === JSON.stringify(expectedQuotas(25, 6)), "The second page should continue the same global sort order.");

    loadMoreFormations.click();
    const thirdPageWindow = quotas();
    assert(thirdPageWindow.length === 45, "Loading the final page should show all filtered records.");
    assert(JSON.stringify(thirdPageWindow.slice(40)) === JSON.stringify(expectedQuotas(5, 1)), "The final page should preserve the global order.");
    assert(formationResultsSummary.textContent.includes("45 dari 45"), "The result count should reflect the full filtered set, not just the current page.");
    assert(JSON.stringify(matchingSourceQuotaOrder) === JSON.stringify(matchingRecords.map((record) => getFormationSortNumber(record, "jumlah"))), "Sorting must not mutate the filtered source records.");
    assert(JSON.stringify(originalSourceOrder) === JSON.stringify(originalRecords.slice(0, 50).map((record) => getFormationField(record, "id"))), "Sorting must not mutate source record order.");

    const missingAgencyRecord = makeRecord(0, "Fallback Agency Row", "Global Sort Program", null);
    formationRecords = [...formationRecords, missingAgencyRecord];
    formationRecordOrder.set(missingAgencyRecord, formationRecordOrder.size);
    document.querySelector("#formationAgencyFilter").value = "";
    document.querySelector("#formationJobFilter").value = "Fallback Agency Row";
    formationSortOrder.value = "source";
    renderFormationResults(true);
    const fallbackCard = document.querySelector(".formation-card");
    const fallbackMark = fallbackCard.querySelector(".formation-agency-mark");
    assert(fallbackMark.textContent === "?" && fallbackMark.getAttribute("aria-hidden") === "true", "Missing agency names should use a decorative initials fallback.");
    assert(fallbackCard.querySelector(".formation-agency").textContent === "Instansi tidak dicantumkan", "The fallback should keep an explicit accessible agency label.");
    fallbackCard.click();
    assert(formationDetailContent.querySelector(".formation-agency-mark")?.textContent === "?", "The detail panel should show the same agency fallback.");
    closeFormationDetailButton.click();

    return {
      filteredCount,
      firstPageQuotas: firstPage,
      secondPageQuotas: secondPageWindow.slice(20),
      thirdPageQuotas: thirdPageWindow.slice(40),
      excludedQuota999: !matchingFormations.includes(excludedHighQuotaRecord),
      sourceOrderUnchanged: true,
    };
  } finally {
    if (selectedFormationRecord) closeFormationDetail(false);
    formationRecords = originalRecords;
    formationRecordOrder = originalRecordOrder;
    formationStringTable.length = originalStringCount;
    formationSortOrder.value = originalSort;
    formationEventFilter.value = originalControls.event;
    formationKindFilter.value = originalControls.kind;
    formationProgramFilter.value = originalControls.program;
    formationEducationLevelFilter.value = originalControls.level;
    document.querySelector("#formationAgencyFilter").value = originalControls.agency;
    document.querySelector("#formationLocationFilter").value = originalControls.location;
    document.querySelector("#formationTypeFilter").value = originalControls.type;
    document.querySelector("#formationJobFilter").value = originalControls.job;
    shownFormationCount = originalShownCount;
    updateFormationProgramSuggestions(originalControls.program);
    renderFormationResults(false);
  }
};
