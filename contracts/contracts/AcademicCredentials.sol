// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract AcademicCredentials {
    struct Credential {
        address student;
        string studentName;
        string courseName;
        string institutionName;
        uint256 issueDate;
        bool valid;
    }

    address public institution;
    mapping(bytes32 => Credential) private credentials;
    mapping(address => bytes32[]) private studentCredentialIds;
    mapping(address => uint256) public skillTokens;

    event CredentialIssued(bytes32 indexed credentialId, address indexed student, string courseName);
    event CredentialRevoked(bytes32 indexed credentialId);
    event SkillTokenAwarded(address indexed student, uint256 amount);

    modifier onlyInstitution() {
        require(msg.sender == institution, "Only institution can perform this action");
        _;
    }

    constructor() {
        institution = msg.sender;
    }

    function issueCredential(
        address student,
        string memory studentName,
        string memory courseName,
        string memory institutionName
    ) public onlyInstitution returns (bytes32) {
        require(student != address(0), "Invalid student address");
        require(bytes(studentName).length > 0, "Student name required");
        require(bytes(courseName).length > 0, "Course name required");
        require(bytes(institutionName).length > 0, "Institution name required");

        bytes32 credentialId = keccak256(
            abi.encodePacked(student, courseName, block.timestamp)
        );

        credentials[credentialId] = Credential({
            student: student,
            studentName: studentName,
            courseName: courseName,
            institutionName: institutionName,
            issueDate: block.timestamp,
            valid: true
        });

        studentCredentialIds[student].push(credentialId);

        emit CredentialIssued(credentialId, student, courseName);

        skillTokens[student] += 10;
        emit SkillTokenAwarded(student, 10);

        return credentialId;
    }

    function verifyCredential(bytes32 credentialId) public view returns (bool) {
        return credentials[credentialId].valid;
    }

    function revokeCredential(bytes32 credentialId) public onlyInstitution {
        require(credentials[credentialId].valid, "Credential already revoked or invalid");
        credentials[credentialId].valid = false;
        emit CredentialRevoked(credentialId);
    }

    function getSkillTokens(address student) public view returns (uint256) {
        return skillTokens[student];
    }

    function getCredential(bytes32 credentialId)
        public
        view
        returns (
            address student,
            string memory studentName,
            string memory courseName,
            string memory institutionName,
            uint256 issueDate,
            bool valid
        ) {
        Credential memory credential = credentials[credentialId];
        return (
            credential.student,
            credential.studentName,
            credential.courseName,
            credential.institutionName,
            credential.issueDate,
            credential.valid
        );
    }

    function getStudentCredentialIds(address student) public view returns (bytes32[] memory) {
        return studentCredentialIds[student];
    }
}