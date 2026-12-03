package com.trade.tradelicense.application.validators;

import com.trade.tradelicense.application.commands.ApproveTradeLicenseApplicationCommand;
import com.trade.tradelicense.application.commands.ReviewTradeLicenseApplicationCommand;
import com.trade.tradelicense.application.common.TradeLicenseApplicationRepositoryPort;
import com.trade.tradelicense.application.common.TradeLicenseRepositoryPort;
import com.trade.tradelicense.application.exceptions.DuplicateLicenseNumberException;
import com.trade.tradelicense.domain.enums.ApprovalDecision;
import com.trade.tradelicense.domain.enums.ReviewDecision;
import com.trade.tradelicense.domain.enums.UserRole;
import org.junit.jupiter.api.Test;

import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThatCode;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

/**
 * Regression tests: a reviewer or approver must be able to act on more than one application.
 */
class WorkflowValidatorTests {

    private final TradeLicenseApplicationRepositoryPort applications = mock(TradeLicenseApplicationRepositoryPort.class);
    private final TradeLicenseRepositoryPort licenses = mock(TradeLicenseRepositoryPort.class);

    @Test
    void reviewerWhoReviewedBeforeCanReviewAnotherApplication() {
        when(applications.existsByReviewerId(any())).thenReturn(true);
        ReviewApplicationValidator validator = new ReviewApplicationValidator(applications);

        var command = new ReviewTradeLicenseApplicationCommand(
                UUID.randomUUID(), UUID.randomUUID(), UserRole.REVIEWER, ReviewDecision.ACCEPT, "Looks good");

        assertThatCode(() -> validator.validate(command)).doesNotThrowAnyException();
    }

    @Test
    void approverWhoApprovedBeforeCanApproveAnotherApplication() {
        when(applications.existsByApproverId(any())).thenReturn(true);
        ApproveApplicationValidator validator = new ApproveApplicationValidator(applications, licenses);

        var command = new ApproveTradeLicenseApplicationCommand(
                UUID.randomUUID(), UUID.randomUUID(), UserRole.APPROVER, ApprovalDecision.APPROVE,
                "Approved", "TL-2026-ABCDEF12", "TIN-ABCDEF", "PLC");

        assertThatCode(() -> validator.validate(command)).doesNotThrowAnyException();
    }

    @Test
    void approvalStillRejectsDuplicateLicenseNumbers() {
        when(licenses.existsByLicenseNumber(any())).thenReturn(true);
        ApproveApplicationValidator validator = new ApproveApplicationValidator(applications, licenses);

        var command = new ApproveTradeLicenseApplicationCommand(
                UUID.randomUUID(), UUID.randomUUID(), UserRole.APPROVER, ApprovalDecision.APPROVE,
                "Approved", "TL-2026-0001", "TIN-ABCDEF", "PLC");

        assertThatThrownBy(() -> validator.validate(command)).isInstanceOf(DuplicateLicenseNumberException.class);
    }
}
