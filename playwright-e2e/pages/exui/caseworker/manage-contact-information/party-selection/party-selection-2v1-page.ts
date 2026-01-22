import { Page } from '@playwright/test';
import BasePage from '../../../../../base/base-page';
import { AllMethodsStep } from '../../../../../decorators/test-steps';
import CCDCaseData from '../../../../../models/ccd/ccd-case-data';
import ExuiPage from '../../../exui-page/exui-page';
import { subheadings, radioButtons } from './party-selection-content';

@AllMethodsStep()
export default class PartySelection1v2DSPage extends ExuiPage(BasePage) {

  constructor(page: Page) {
    super(page);
  }

  async verifyContent(ccdCaseData: CCDCaseData) {
    await super.runVerifications([
      super.verifyHeadings(ccdCaseData),
      super.expectSubheading(subheadings.detailsUpdate),

      super.expectLabel(radioButtons.party.claimant1.label),

      super.expectLabel(radioButtons.party.claimant2.label),
      super.expectLabel(radioButtons.party.claimant1LRIndividuals.label),
      super.expectLabel(radioButtons.party.claimantsWitnesses.label),
      super.expectLabel(radioButtons.party.claimantsExperts.label),

      super.expectLabel(radioButtons.party.defendant1.label),
      super.expectLabel(radioButtons.party.defendant1LRIndividuals.label),
      super.expectLabel(radioButtons.party.defendant1Witnesses.label),
      super.expectLabel(radioButtons.party.defendant1Experts.label)
    ]);
  }

  async claimant1() {
    await super.clickBySelector(radioButtons.party.claimant1.selector);
  }

  async claimant2() {
    await super.clickBySelector(radioButtons.party.claimant2.selector);
  }

  async claimant1LRIndiv() {
    await super.clickBySelector(radioButtons.party.claimant1LRIndividuals.selector);
  }

  async claimantsWitnesses() {
    await super.clickBySelector(radioButtons.party.claimantsWitnesses.selector);
  }

  async claimantsExperts() {
    await super.clickBySelector(radioButtons.party.claimantsExperts.selector);
  }

  async defendant1() {
    await super.clickBySelector(radioButtons.party.defendant1.selector);
  }

  async defendant1LRIndividuals() {
    await super.clickBySelector(radioButtons.party.defendant1LRIndividuals.selector);
  }

  async defendant1Witnesses() {
    await super.clickBySelector(radioButtons.party.defendant1Witnesses.selector);
  }
  
  async defendant1Experts() {
    await super.clickBySelector(radioButtons.party.defendant1Experts.selector);
  }


  async submit() {
    await super.retryClickSubmit();
  }
}
