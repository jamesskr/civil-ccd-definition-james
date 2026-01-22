import { Page } from '@playwright/test';
import BasePage from '../../../../../base/base-page';
import { AllMethodsStep } from '../../../../../decorators/test-steps';
import CCDCaseData from '../../../../../models/ccd/ccd-case-data';
import ExuiPage from '../../../exui-page/exui-page';
import { subheadings, radioButtons } from './applicant-content';
//import PartyTypeIndividualFragment from '../../../../../fragments/party-type/party-type-individual-fragment.ts';

@AllMethodsStep()
export default class ApplicantPage extends ExuiPage(BasePage) {

  constructor(page: Page) {
    super(page);
  }

  async verifyContent(ccdCaseData: CCDCaseData) {
    await super.runVerifications([
      super.verifyHeadings(ccdCaseData),
      super.expectSubheading(subheadings.detailsUpdate),

    ]);
  }


  async submit() {
    await super.retryClickSubmit();
  }
}
