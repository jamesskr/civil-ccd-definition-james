import { test } from '../../playwright-fixtures/index';

test.describe('Specified Small Track 1v1 > JAMES Individual', async () => {
  test('Defendant Full Defence Claimant Intent To Proceed', async ({
    ClaimantSolicitorSpecSteps,
    DefendantSolicitor1SpecSteps,
    ClaimantSolicitorSpecApiSteps,
    CaseRoleAssignmentApiSteps,
  }) => {
    await ClaimantSolicitorSpecSteps.Login();
    //await ClaimantSolicitorSpecSteps.CreateClaimSmallTrack1v1();
    //await ClaimantSolicitorSpecSteps.CreateClaimSmallTrack1v1JAMESIndividual();
    //await ClaimantSolicitorSpecSteps.CreateClaimSmallTrack1v1JAMESCompany();
    //await ClaimantSolicitorSpecSteps.CreateClaimSmallTrack1v1JAMESOrganisation();
    await ClaimantSolicitorSpecSteps.CreateClaimSmallTrack1v1JAMESSoleTrader();
    await ClaimantSolicitorSpecApiSteps.MakePaymentForClaimIssue();
    await CaseRoleAssignmentApiSteps.AssignCaseRoleToDS1();
    await DefendantSolicitor1SpecSteps.Login();
    await DefendantSolicitor1SpecSteps.RespondSmallTrackFullDefence1v1();
    await ClaimantSolicitorSpecSteps.Login();
    await ClaimantSolicitorSpecSteps.RespondSmallClaimIntentToProceed1v1();
  });
});
