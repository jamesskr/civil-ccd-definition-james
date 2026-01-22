import { Page } from '@playwright/test';
import BasePage from '../../../../../base/base-page';
import { AllMethodsStep } from '../../../../../decorators/test-steps';
import CCDCaseData from '../../../../../models/ccd/ccd-case-data';
import ExuiPage from '../../../exui-page/exui-page';
import { subheadings, radioButtons } from './party-selection-content';

@AllMethodsStep()
export default class PartySelectionPage extends ExuiPage(BasePage) {

  constructor(page: Page) {
    super(page);
  }

  async verifyContent(ccdCaseData: CCDCaseData) {
    await super.runVerifications([
      super.verifyHeadings(ccdCaseData),
      super.expectSubheading(subheadings.detailsUpdate),

      super.expectLabel(radioButtons.party.claimant1.label),
      super.expectLabel(radioButtons.party.claimant1LRIndividuals.label),

      super.expectLabel(radioButtons.party.defendant1.label),
      super.expectLabel(radioButtons.party.defendant1LRIndividuals.label),
    ]);
  }

  async selectClaimant1() {
    await super.clickBySelector(radioButtons.party.claimant1.selector);
  }

  async selectClaimant1LRIndividuals() {
    await super.clickBySelector(radioButtons.party.claimant1LRIndividuals.selector);
  }

  async selectDefendant1() {
    await super.clickBySelector(radioButtons.party.defendant1.selector);
  }

  async selectDefendant1LRIndividuals() {
    await super.clickBySelector(radioButtons.party.defendant1LRIndividuals.selector);
  }

  async submit() {
    await super.retryClickSubmit();
  }
}
